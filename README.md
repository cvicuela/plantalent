# TalentHub

Marketplace mobile-first para la República Dominicana — conecta Talentos, Recursos, Venues y Anuncios.

## Stack

- **Next.js 14** (App Router)
- **Supabase** (Auth + Database + RLS)
- **PayPal** (Payments — sandbox + production)
- **Netlify** (Deployment)

## Setup

### 1. Clonar e instalar

```bash
git clone <repo>
cd talenthub
npm install
```

### 2. Variables de entorno

```bash
cp .env.example .env.local
# Fill in all values
```

### 3. Supabase

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ejecutar migración:
   ```bash
   # En Supabase SQL Editor o via CLI:
   supabase db push
   # O copiar y ejecutar: supabase/migrations/001_initial.sql
   ```
3. Copiar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` de Project Settings → API

### 4. PayPal

1. Crear app en [developer.paypal.com](https://developer.paypal.com)
2. Copiar Client ID y Secret
3. Para producción: cambiar `PAYPAL_BASE_URL` a `https://api-m.paypal.com`

### 5. Dev local

```bash
npm run dev
```

### 6. Deploy a Netlify

1. Conectar repo en Netlify
2. Agregar variables de entorno en Netlify UI
3. Build command: `npm run build`
4. Publish directory: `.next`

## Estructura

```
app/
├── (app)/          # Marketplace (talentos, recursos, venues, anuncios)
├── (auth)/         # Login + Register
├── (dashboard)/    # Dashboard cliente + proveedor
└── api/            # API routes (bookings, payments, webhooks)

components/
├── booking/        # BookingFlow, PayPalButton, Calendar
├── layout/         # BottomNav, Navbar, StatusBar
├── marketplace/    # ListingCard, SearchBar, CategoryPills, etc.
├── shared/         # SmartImage, RatingStars
└── talent/         # TalentProfile, PackageCard, ReviewCard

lib/
├── supabase/       # Browser, server, middleware clients
└── paypal/         # Token management, order creation/capture
```

## Comisiones

Configurables via variables de entorno:
- `APP_COMMISSION_INITIAL=0.15` — 15% comisión proveedor
- `APP_PROTECTION_FEE=0.03` — 3% fee protección al cliente
- `APP_AD_COMMISSION=0.01` — 1% para anuncios
- `APP_ARBITRATION_FEE=0.15` — 15% fee si hay disputa

## Flujo de Booking

1. Cliente selecciona servicio → `POST /api/payments/intent` → crea booking + PayPal order
2. Cliente completa pago en PayPal UI
3. `POST /api/payments/capture` → captura fondos → booking `funds_held`
4. Proveedor confirma evento completado → `POST /api/bookings/{id}/confirm`
5. 7 días de ventana para disputas/reseñas
6. Si ambos reseñan → fondos liberados inmediatamente
7. Si no hay reseñas en 7 días → auto-liberación, penalización de reputación
8. Disputa → `dispute_active`, fondos congelados hasta resolución admin
