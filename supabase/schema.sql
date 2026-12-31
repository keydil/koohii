-- ============================================================================
-- JAVANICA COFFEE & ROASTERY — SUPABASE TRANSACTIONS & SHIPPING RATES SCHEMA
-- ============================================================================
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor -> New Query.
-- Aman dijalankan ulang (idempotent).

-- 1. Tabel utama transaksi (mendukung Order Biji Kopi & Pendaftaran Event)
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  kind text not null check (kind in ('shop', 'event')),
  status text not null default 'pending_verification'
    check (status in ('awaiting_shipping', 'awaiting_payment', 'pending_verification', 'verified', 'rejected', 'processing', 'completed', 'cancelled')),
  rejection_reason text,

  -- Data Konsumen
  customer_name text not null,
  whatsapp text not null,
  email text,
  delivery_method text,
  shipping_label text,
  shipping_cost integer not null default 0 check (shipping_cost >= 0),
  city text,
  address text,
  notes text,

  -- Rincian Item (Shop) atau Event Draft (Events)
  items jsonb not null default '[]'::jsonb,
  event_details jsonb,
  subtotal integer not null check (subtotal >= 0),

  -- Pembayaran (khusus QRIS & Transfer Bank) & Bukti Bayar
  payment_method text not null check (payment_method in ('qris', 'bank_transfer')),
  selected_bank text,
  sender_name text,
  proof_url text,
  proof_path text,
  proof_file_name text,
  proof_is_pdf boolean not null default false,

  -- Status notifikasi WhatsApp Admin (Fonnte)
  wa_admin_notified boolean not null default false,
  wa_customer_notified boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Pastikan kolom ongkir & penolakan bukti bayar tersedia jika tabel sudah dibuat sebelumnya
alter table public.transactions add column if not exists shipping_label text;
alter table public.transactions add column if not exists shipping_cost integer not null default 0;
alter table public.transactions add column if not exists rejection_reason text;
alter table public.transactions drop constraint if exists transactions_status_check;
alter table public.transactions add constraint transactions_status_check
  check (status in ('awaiting_shipping', 'awaiting_payment', 'pending_verification', 'verified', 'rejected', 'processing', 'completed', 'cancelled'));

create index if not exists idx_transactions_order_code on public.transactions (order_code);
create index if not exists idx_transactions_created_at on public.transactions (created_at desc);

-- Aktifkan RLS (akses langsung dari browser diblokir; semua insert/read lewat server API Route dengan Service Role Key)
alter table public.transactions enable row level security;

-- 2. Tabel biaya ongkir manual (diisi & dikelola oleh admin/operator Javanica)
create table if not exists public.shipping_rates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  delivery_type text not null check (delivery_type in ('instant', 'ekspedisi')),
  region_name text not null,
  courier_name text not null,
  estimate_etd text not null default '1-3 hari',
  price integer not null check (price >= 0),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_shipping_rates_active on public.shipping_rates (is_active, sort_order);
alter table public.shipping_rates enable row level security;

-- Seed awal tarif ongkir (admin/operator bisa ubah atau tambah nanti dari dashboard)
insert into public.shipping_rates (code, delivery_type, region_name, courier_name, estimate_etd, price, sort_order)
values
  ('bdg-instant', 'instant', 'Kota Bandung & Cimahi', 'GoSend / GrabExpress Instant', 'Same Day', 15000, 1),
  ('bdg-reg', 'ekspedisi', 'Bandung Raya', 'JNE / J&T Reguler', '1-2 hari', 10000, 2),
  ('jabar-reg', 'ekspedisi', 'Jawa Barat Lainnya', 'JNE / J&T Reguler', '1-2 hari', 16000, 3),
  ('jabodetabek-reg', 'ekspedisi', 'Jabodetabek', 'JNE / J&T Reguler', '1-2 hari', 18000, 4),
  ('jateng-diy-reg', 'ekspedisi', 'Jawa Tengah & DIY', 'JNE / J&T Reguler', '2-3 hari', 22000, 5),
  ('jatim-reg', 'ekspedisi', 'Jawa Timur', 'JNE / J&T Reguler', '2-4 hari', 25000, 6),
  ('luar-jawa-reg', 'ekspedisi', 'Luar Pulau Jawa (Sumatra, Bali, Kalimantan, Sulawesi)', 'JNE / J&T / Paxel', '3-6 hari', 38000, 7)
on conflict (code) do nothing;

-- 3. Storage Bucket untuk bukti pembayaran (QRIS / Transfer Bank)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'payment-proofs',
  'payment-proofs',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']
)
on conflict (id) do nothing;

-- Public read agar URL bukti bayar bisa ditampilkan di struk
drop policy if exists "Public read payment proofs" on storage.objects;
create policy "Public read payment proofs"
  on storage.objects for select
  using (bucket_id = 'payment-proofs');

-- Segarkan schema cache PostgREST agar kolom baru langsung terbaca
notify pgrst, 'reload schema';
