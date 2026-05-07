# ClearSole - Jasa Cuci Sepatu Profesional

Web app untuk layanan cuci sepatu dengan sistem membership, tracking real-time, dan notifikasi otomatis.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **State**: Zustand

## Fitur

### Priority Features
1. **Membership System**
   - Poin otomatis setiap transaksi
   - History transaksi & poin real-time
   - Dashboard transparan untuk cek poin customer
   - Promo khusus member

2. **Tracking Status Pesanan**
   - Status: Diterima → Dicuci → Selesai → Dikirim
   - Notifikasi WhatsApp otomatis
   - Timeline pesanan dengan estimasi waktu

3. **Database Pelanggan & Kondisi Sepatu**
   - Profil customer lengkap
   - Riwayat layanan sepatu
   - Tracking kondisi sepatu terkini
   - Catatan khusus per sepatu

4. **Notifikasi Otomatis**
   - WhatsApp: Sepatu diterima, proses, selesai, dikirim
   - Pengingat jadwal pengantaran
   - Notifikasi reward/poin bertambah

### Supporting Features
1. **Booking Jadwal**
   - Pilih slot waktu antar/jemput
   - Konfirmasi otomatis ke WA

2. **Katalog Layanan**
   - Daftar layanan & harga
   - Estimasi waktu per layanan

3. **Tips Perawatan Sepatu**
   - Artikel edukasi
   - Per jenis sepatu & masalah

4. **Laporan Bisnis**
   - Pendapatan harian/bulanan
   - Pelanggan paling aktif
   - Layanan terpopuler

## Pages & Features

### 🏠 Homepage (`/`)
- Landing page dengan info layanan
- Call-to-action untuk booking
- Link ke dashboard customer & admin

### 👤 Customer Dashboard (`/dashboard`)
- **Overview**: Ringkasan poin, pesanan, status
- **Pesanan**: List semua pesanan dengan tracking
- **Booking**: Form booking layanan dengan jadwal
- **Tips**: Artikel perawatan sepatu

### 🔧 Admin Dashboard (`/admin`)
- **Overview**: Statistik bisnis real-time
- **Pesanan**: Kelola semua pesanan
- **Pelanggan**: Database pelanggan & member
- **Layanan**: Kelola katalog layanan
- **Laporan**: Analytics & business reports

## Setup

### 1. Clone & Install

```bash
cd clears-sole
npm install
```

### 2. Environment Variables

Copy `.env.example` ke `.env.local` dan isi dengan:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=your_twilio_whatsapp_number
```

### 3. Setup Database Supabase

1. Buat project baru di [supabase.com](https://supabase.com)
2. Masuk ke SQL Editor di dashboard
3. Copy dan run SQL dari `database-schema.sql`
4. Copy URL dan anon key ke `.env.local`

### 4. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── dashboard/            # Customer dashboard
│   │   └── page.tsx          # Dashboard customer
│   └── admin/                # Admin dashboard
│       └── page.tsx          # Dashboard admin
├── components/               # React components
│   ├── SideNav.tsx           # Sidebar navigation (BCA-style)
│   └── ui/                   # UI components (Button, Card, etc.)
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
├── lib/                      # Utilities
│   ├── supabase.ts           # Supabase client
│   └── utils.ts              # Helper functions
└── types/                    # TypeScript types
```

## Database Schema

Lihat `database-schema.sql` untuk lengkapnya.

### Tabel Utama
- `customers` - Data pelanggan & membership
- `shoes` - Data sepatu pelanggan
- `orders` - Transaksi & status pesanan
- `order_items` - Detail item per order
- `services` - Katalog layanan
- `points_history` - History poin pelanggan
- `notifications` - Log notifikasi
- `care_tips` - Artikel tips perawatan

## Deployment

### Vercel (Recommended)

1. Push ke GitHub
2. Connect repo ke Vercel
3. Add environment variables
4. Deploy

### Environment Variables di Vercel

Add semua variabel dari `.env.local` ke Vercel settings.

## Development

### Install Dependencies Tambahan

```bash
npm install class-variance-authority clsx tailwind-merge lucide-react
npm install @supabase/supabase-js react-hook-form zod @hookform/resolvers recharts date-fns zustand
```

### Build & Test

```bash
npm run build
npm run start
npm run lint
```

## Inspirasi Design

UI dibuat dengan gaya BCA (Bank Central Asia):
- **Clean & Professional**: White background, blue accent
- **Side Navigation**: Fixed sidebar di kanan (seperti BCA)
- **Responsive**: Mobile-friendly dengan hamburger menu
- **Information Hierarchy**: Kartu-kartu dengan status visual
- **Real-time Updates**: Badge notifikasi & status indicators
- **User-Friendly**: Search bar, quick actions, dashboard overview

## Features Implementation Status

### ✅ Completed
- [x] Project setup dengan Next.js 14 + TypeScript
- [x] UI components (Button, Card, Input, Select, Textarea)
- [x] Customer Dashboard UI
- [x] Admin Dashboard UI
- [x] Responsive navigation (desktop + mobile)
- [x] BCA-style design
- [x] Mock data untuk demo
- [x] Modal/Dialog components
- [x] Skeleton loading states
- [x] Toast notifications (react-hot-toast)
- [x] Form validation (Zod + React Hook Form)
- [x] Multi-step Booking form
- [x] Charts & Analytics (Recharts)
- [x] Search & Filter functionality
- [x] Animations (Framer Motion)
- [x] Mobile menu dengan slide-in animation
- [x] Database schema lengkap

### 🚧 In Progress
- [ ] Supabase integration
- [ ] Real-time tracking
- [ ] WhatsApp notifications

### 📋 Planned
- [ ] Auth system (Supabase Auth)
- [ ] Payment integration
- [ ] File upload (shoe photos)
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Member management system

## Portfolio Points

Project ini sangat bagus untuk portfolio karena:
1. **Modern Tech Stack**: Next.js 14, TypeScript, Supabase
2. **Complex Features**: Real-time, notifications, membership
3. **Professional Design**: BCA-inspired UI/UX
4. **Full-Stack**: Frontend + Backend + Database
5. **Real Business Case**: SaaS application

## Credits

- **Design Inspiration**: Bank Central Asia (BCA) website
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Database**: Supabase
