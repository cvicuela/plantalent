-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── PROFILES ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id                uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name         text,
  avatar_url        text,
  phone             text,
  role_client       boolean DEFAULT true,
  role_supplier     boolean DEFAULT false,
  supplier_verified boolean DEFAULT false,
  business_name     text,
  description       text,
  payout_email      text,
  reputation_score  int DEFAULT 100,
  average_rating    decimal(3,2) DEFAULT 0,
  total_reviews     int DEFAULT 0,
  push_token        text,
  created_at        timestamptz DEFAULT now()
);

-- ─── LISTINGS ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS listings (
  id              uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  supplier_id     uuid REFERENCES profiles(id) ON DELETE CASCADE,
  category        text NOT NULL CHECK (category IN ('talentos','recursos','venues','anuncios')),
  subcategory     text,
  title           text NOT NULL,
  description     text,
  price           decimal(10,2),
  price_type      text CHECK (price_type IN ('hour','day','event','spot','week','month')),
  location_lat    decimal(10,6),
  location_lng    decimal(10,6),
  city            text DEFAULT 'Santo Domingo',
  main_image_url  text,
  gallery_urls    text[],
  rating          decimal(3,2) DEFAULT 0,
  total_reviews   int DEFAULT 0,
  is_active       boolean DEFAULT true,
  created_at      timestamptz DEFAULT now()
);

-- ─── BOOKINGS ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
  id                        uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_ref               text UNIQUE DEFAULT 'TH-' || upper(substring(uuid_generate_v4()::text,1,8)),
  client_id                 uuid REFERENCES profiles(id),
  supplier_id               uuid REFERENCES profiles(id),
  listing_id                uuid REFERENCES listings(id),
  status                    text DEFAULT 'pending' CHECK (status IN (
                              'pending','paid','funds_held','dispute_window_open',
                              'dispute_active','released','auto_released','completed','cancelled'
                            )),
  start_datetime            timestamptz,
  end_datetime              timestamptz,
  event_date                date,
  base_price                decimal(10,2),
  commission_rate           decimal(4,3),
  commission_amount         decimal(10,2),
  protection_fee            decimal(10,2),
  total_paid                decimal(10,2),
  supplier_net              decimal(10,2),
  platform_net              decimal(10,2),
  paypal_order_id           text,
  paypal_capture_id         text,
  event_completed_at        timestamptz,
  release_at                timestamptz,
  review_submitted_client   boolean DEFAULT false,
  review_submitted_supplier boolean DEFAULT false,
  review_attempts           int DEFAULT 0,
  dispute_opened            boolean DEFAULT false,
  auto_released             boolean DEFAULT false,
  notes                     text,
  created_at                timestamptz DEFAULT now(),
  updated_at                timestamptz DEFAULT now()
);

-- ─── REVIEWS ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reviews (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id   uuid REFERENCES bookings(id),
  reviewer_id  uuid REFERENCES profiles(id),
  reviewed_id  uuid REFERENCES profiles(id),
  rating       int CHECK (rating BETWEEN 1 AND 5),
  comment      text,
  created_at   timestamptz DEFAULT now()
);

-- ─── DISPUTES ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS disputes (
  id                      uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id              uuid REFERENCES bookings(id),
  opened_by               uuid REFERENCES profiles(id),
  reason                  text,
  status                  text DEFAULT 'open' CHECK (status IN ('open','resolved_client','resolved_supplier')),
  admin_notes             text,
  arbitration_fee_applied decimal(10,2),
  resolved_at             timestamptz,
  created_at              timestamptz DEFAULT now()
);

-- ─── SUPPLIER WALLET ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS supplier_wallet (
  id                uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  supplier_id       uuid UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  available_balance decimal(10,2) DEFAULT 0,
  pending_balance   decimal(10,2) DEFAULT 0,
  total_earned      decimal(10,2) DEFAULT 0
);

-- ─── TRANSACTIONS ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS transactions (
  id         uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id uuid REFERENCES bookings(id),
  user_id    uuid REFERENCES profiles(id),
  type       text CHECK (type IN ('payment','commission','protection','payout','arbitration','refund')),
  amount     decimal(10,2),
  created_at timestamptz DEFAULT now()
);

-- ─── TRIGGERS ────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'avatar_url');
  INSERT INTO public.supplier_wallet (supplier_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS bookings_updated_at ON bookings;
CREATE TRIGGER bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE OR REPLACE FUNCTION update_listing_rating()
RETURNS trigger AS $$
BEGIN
  UPDATE listings
  SET
    rating = (SELECT AVG(r.rating) FROM reviews r
              JOIN bookings b ON r.booking_id = b.id
              WHERE b.listing_id = listings.id),
    total_reviews = (SELECT COUNT(*) FROM reviews r
                     JOIN bookings b ON r.booking_id = b.id
                     WHERE b.listing_id = listings.id)
  WHERE id = (SELECT listing_id FROM bookings WHERE id = NEW.booking_id);

  UPDATE profiles
  SET
    average_rating = (SELECT AVG(rating) FROM reviews WHERE reviewed_id = profiles.id),
    total_reviews  = (SELECT COUNT(*) FROM reviews WHERE reviewed_id = profiles.id)
  WHERE id = NEW.reviewed_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS after_review_insert ON reviews;
CREATE TRIGGER after_review_insert
  AFTER INSERT ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_listing_rating();

-- ─── RLS ─────────────────────────────────────────────────────────────────────
ALTER TABLE profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings       ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings       ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews        ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes       ENABLE ROW LEVEL SECURITY;
ALTER TABLE supplier_wallet ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions   ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- listings
CREATE POLICY "Listings are viewable by everyone"
  ON listings FOR SELECT USING (true);

CREATE POLICY "Suppliers can insert own listings"
  ON listings FOR INSERT WITH CHECK (auth.uid() = supplier_id);

CREATE POLICY "Suppliers can update own listings"
  ON listings FOR UPDATE USING (auth.uid() = supplier_id);

CREATE POLICY "Suppliers can delete own listings"
  ON listings FOR DELETE USING (auth.uid() = supplier_id);

-- bookings
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = client_id OR auth.uid() = supplier_id);

CREATE POLICY "Clients can insert bookings"
  ON bookings FOR INSERT WITH CHECK (auth.uid() = client_id);

CREATE POLICY "Parties can update own bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = client_id OR auth.uid() = supplier_id);

-- reviews
CREATE POLICY "Reviews are public"
  ON reviews FOR SELECT USING (true);

CREATE POLICY "Reviewer can insert own review"
  ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- disputes
CREATE POLICY "Parties can view own disputes"
  ON disputes FOR SELECT
  USING (
    auth.uid() = opened_by OR
    auth.uid() IN (
      SELECT client_id FROM bookings WHERE id = booking_id
      UNION
      SELECT supplier_id FROM bookings WHERE id = booking_id
    )
  );

CREATE POLICY "Parties can insert disputes"
  ON disputes FOR INSERT WITH CHECK (auth.uid() = opened_by);

-- supplier_wallet
CREATE POLICY "Supplier reads own wallet"
  ON supplier_wallet FOR SELECT USING (auth.uid() = supplier_id);

-- transactions
CREATE POLICY "User reads own transactions"
  ON transactions FOR SELECT USING (auth.uid() = user_id);

-- ─── INDEXES ─────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS listings_category_idx ON listings(category);
CREATE INDEX IF NOT EXISTS listings_supplier_idx ON listings(supplier_id);
CREATE INDEX IF NOT EXISTS bookings_client_idx   ON bookings(client_id);
CREATE INDEX IF NOT EXISTS bookings_supplier_idx ON bookings(supplier_id);
CREATE INDEX IF NOT EXISTS bookings_status_idx   ON bookings(status);
CREATE INDEX IF NOT EXISTS reviews_booking_idx   ON reviews(booking_id);
CREATE INDEX IF NOT EXISTS reviews_reviewed_idx  ON reviews(reviewed_id);
