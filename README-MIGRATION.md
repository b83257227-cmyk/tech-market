# Tech Market — Next.js + Supabase migration

This branch is a separate migration track. The existing public static storefront on `main` is intentionally untouched.

## Stack
- Next.js App Router + TypeScript
- Supabase Postgres, Auth, Row Level Security, and Storage
- Vercel deployment target
- Cloudflare R2 can be evaluated for product media after the core migration is tested.

## Environment
Copy `.env.example` to `.env.local` and set the Supabase project URL and publishable key. Never place a Supabase service-role key in browser code or commit secrets.

## Database
The Supabase project `gfvskfxenniquzawvpjs` has been created in eu-central-1. Core tables, RLS policies, starter categories, product image storage bucket, and the transactional `create_store_order` RPC have been applied directly to the project. Generated database types are stored in `lib/database.types.ts`.

## Safety / launch
The database starts empty of products and shipping centers. Do not publish demo products or claim payment collection is active. COD is supported as an order request; Vodafone Cash and InstaPay are recorded as payment preferences only and require manual confirmation until a payment provider and reconciliation process are implemented.

## Migration status
This branch is a working migration, not production-ready. The original `main` branch remains unchanged while authentication, catalog, checkout, admin, partner, shipping, and operational tests are completed.

## Current infrastructure
- Supabase project: `gfvskfxenniquzawvpjs` (eu-central-1, healthy).
- Vercel project: `tech-market` created with the public Supabase URL and publishable key configured. It is not yet connected to GitHub because the Vercel account needs a GitHub Login Connection.
- Git branch: `supabase-next-migration`; the existing `main` branch remains untouched.
- Product image storage currently uses the Supabase Storage bucket `product-images`. Cloudflare R2 bucket creation was blocked because R2 has not yet been enabled in the Cloudflare dashboard.
- Security advisor: no anonymous SECURITY DEFINER execution remains. The authenticated order-creation RPC is intentionally SECURITY DEFINER and checks the authenticated user, product publication, price, stock, and shipping-center status before committing the order.
