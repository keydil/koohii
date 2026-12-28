-- ============================================================================
-- JAVANICA COFFEE & ROASTERY — SUPABASE TRANSACTIONS & PAYMENT PROOF SCHEMA
-- ============================================================================
-- Jalankan SQL ini sekali di Supabase Dashboard -> SQL Editor -> New Query.

-- 1. Tabel utama transaksi (mendukung Order Biji Kopi & Pendaftaran Event)
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  kind text not null check (kind in ('shop', 'event')),
  status text not null default 'pending_verification'
    check (status in ('pending_verification', 'verified', 'processing', 'completed', 'cancelled')),

  -- Data Konsumen
  customer_name text not null,
  whatsapp text not null,
  email text,
  delivery_method text,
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

create index if not exists idx_transactions_order_code on public.transactions (order_code);
create index if not exists idx_transactions_created_at on public.transactions (created_at desc);

-- Aktifkan RLS (akses langsung dari browser diblokir; semua insert/read lewat server API Route dengan Service Role Key)
alter table public.transactions enable row level security;

-- 2. Storage Bucket untuk bukti pembayaran (QRIS / Transfer Bank)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'payment-proofs',
  'payment-proofs',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']
)
on conflict (id) do nothing;

-- Public read agar URL bukti bayar bisa ditampilkan di struk & terkirim ke WhatsApp Admin
drop policy if exists "Public read payment proofs" on storage.objects;
create policy "Public read payment proofs"
  on storage.objects for select
  using (bucket_id = 'payment-proofs');
