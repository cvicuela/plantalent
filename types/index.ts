export type Category = 'talentos' | 'recursos' | 'venues' | 'anuncios'

export type PriceType = 'hour' | 'day' | 'event' | 'spot' | 'week' | 'month'

export type BookingStatus =
  | 'pending'
  | 'paid'
  | 'funds_held'
  | 'dispute_window_open'
  | 'dispute_active'
  | 'released'
  | 'auto_released'
  | 'completed'
  | 'cancelled'

export type TransactionType =
  | 'payment'
  | 'commission'
  | 'protection'
  | 'payout'
  | 'arbitration'
  | 'refund'

export interface Profile {
  id: string
  full_name: string
  avatar_url: string | null
  phone: string | null
  role_client: boolean
  role_supplier: boolean
  supplier_verified: boolean
  business_name: string | null
  description: string | null
  payout_email: string | null
  reputation_score: number
  average_rating: number
  total_reviews: number
  push_token: string | null
  created_at: string
}

export interface Listing {
  id: string
  supplier_id: string
  category: Category
  subcategory: string | null
  title: string
  description: string | null
  price: number | null
  price_type: PriceType | null
  location_lat: number | null
  location_lng: number | null
  city: string
  main_image_url: string | null
  gallery_urls: string[] | null
  rating: number
  total_reviews: number
  is_active: boolean
  created_at: string
  supplier?: Profile
}

export interface Booking {
  id: string
  booking_ref: string
  client_id: string
  supplier_id: string
  listing_id: string
  status: BookingStatus
  start_datetime: string | null
  end_datetime: string | null
  event_date: string | null
  base_price: number
  commission_rate: number
  commission_amount: number
  protection_fee: number
  total_paid: number
  supplier_net: number
  platform_net: number
  paypal_order_id: string | null
  paypal_capture_id: string | null
  event_completed_at: string | null
  release_at: string | null
  review_submitted_client: boolean
  review_submitted_supplier: boolean
  review_attempts: number
  dispute_opened: boolean
  auto_released: boolean
  notes: string | null
  created_at: string
  updated_at: string
  listing?: Listing
  client?: Profile
  supplier?: Profile
}

export interface Review {
  id: string
  booking_id: string
  reviewer_id: string
  reviewed_id: string
  rating: number
  comment: string | null
  created_at: string
  reviewer?: Profile
}

export interface Dispute {
  id: string
  booking_id: string
  opened_by: string
  reason: string
  status: 'open' | 'resolved_client' | 'resolved_supplier'
  admin_notes: string | null
  arbitration_fee_applied: number | null
  resolved_at: string | null
  created_at: string
}

export interface SupplierWallet {
  id: string
  supplier_id: string
  available_balance: number
  pending_balance: number
  total_earned: number
}

export interface Transaction {
  id: string
  booking_id: string | null
  user_id: string
  type: TransactionType
  amount: number
  created_at: string
}

export interface FeeBreakdown {
  basePrice: number
  commissionRate: number
  commissionAmount: number
  protectionFee: number
  totalPaid: number
  supplierNet: number
  platformNet: number
}
