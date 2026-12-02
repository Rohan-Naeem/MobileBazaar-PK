# MobileBazaar PK

Buy and sell new and used mobile phones in Pakistan. Free ads, PKR, PTA status on every listing.

Brand: **MobileBazaar PK** (approved by the owner, 2 Dec 2026).

## What this repo is

A production-quality Next.js 14 (App Router) + TypeScript + Tailwind scaffold, with the full
Supabase PostgreSQL schema in `supabase/migrations/0001_mobilebazaar.sql` and working
pages for: home, browse (search + filters), used, new, brands, cities, price guide,
sell (multi-step ad form), login / register, dashboard, admin, about, contact, FAQ,
how it works, and legal pages.

## What is NOT connected yet (honest status)

- **Supabase is NOT connected until you add env vars.** The code reads
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `.env.local`.
  Until then pages show "Supabase is not connected yet" and no live data loads.
- **Auth** is wired to Supabase Auth in the login/register pages, but only works after
  the Supabase project below is created and env vars are set.
- **Payments at launch are seller-direct, by the owner's decision:** the seller puts
  their own JazzCash / Easypaisa / other payment number on their ad/profile, and the
  buyer pays them directly. There is NO platform payment gateway (no Safepay /
  JazzCash merchant integration) in this build. Do not add gateway credentials here.
- **No courier integration** is connected. Seller-managed delivery / COD is the
  workflow until a courier merchant account is available. No fake tracking is shown.
- **No fake listings.** The database starts empty. Real ads come from real sellers.

## Supabase procedure (step by step)

Do this in the Supabase account you already use for the Global Bizz Hub directory
website. Use a NEW project for MobileBazaar PK - do not reuse the directory
project's database.

1. **Create a new project**
   - Open https://supabase.com/dashboard and sign in to your existing account.
   - Click **New project**.
   - Name: `MobileBazaar PK`. Database password: choose a strong one and save it
     in a password manager (you will need it only for direct database access).
   - Region: choose the closest (e.g. Singapore / Mumbai).
   - Wait for the project to finish provisioning (1-2 minutes).

2. **Enable Email auth**
   - In the new project go to **Authentication > Providers**.
   - Make sure **Email** is enabled. Leave "Confirm email" ON so new accounts
     must verify their email.
   - Optional later: enable Phone auth if you add SMS verification.

3. **Create the Storage bucket for listing images**
   - Go to **Storage > New bucket**.
   - Name: `listing-images`. Make it **Public** (photos on ads are public).
   - In the bucket's Policies, allow authenticated users to upload and the
     public to read. If you are unsure, use the default public-bucket policies
     Supabase offers and test one upload from the Sell page.

4. **Run the database migration**
   - Go to **SQL Editor > New query**.
   - Open `supabase/migrations/0001_mobilebazaar.sql` from this repo, copy all
     of it, paste it into the SQL Editor, and click **Run**.
   - It creates profiles, brands, models, cities, listings, listing_images,
     conversations, messages, favorites, orders, order_items, payments,
     reports, notifications, packages, subscriptions, dealer_profiles,
     blog_posts, login_events and admin_settings, plus indexes and Row Level
     Security policies, and seeds the 15 brands, 13 cities and 5 packages.
   - Check the result says success and no errors. If a table already exists
     the script is safe to re-run (it uses `if not exists`).

5. **Copy the Project URL and anon key**
   - Go to **Settings > API**.
   - Copy **Project URL** and the **anon / public** key.
   - In this repo: `cp .env.example .env.local` and paste those two values in.
   - **Never share the service_role key, and never put it in frontend code
     or in .env.local for the browser.** It is only for trusted server code.

6. **Make yourself admin**
   - Register an account on the site, then in Supabase go to
     **Table Editor > profiles**, find your row, and set `role` to `admin`.
   - The admin panel (`/admin`) then shows logins, users, listings, and lets
     you delete any listing or account (deleting an account also removes
     their listings; the Auth user itself must also be deleted in
     Authentication > Users).

7. **Deploy to Vercel**
   - Push this repo to GitHub (already done for `Rohan-Naeem/MobileBazaar-PK`).
   - In Vercel, **Add New > Project**, import the repo.
   - In **Environment Variables** add the same two values:
     `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Deploy. Add your custom domain in Vercel > Settings > Domains when ready.

8. **Google Analytics 4 (optional, later)**
   - Create a GA4 property, copy the Measurement ID, and set
     `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` / Vercel.

## Rules in this project

- Browse free, no account. Account required to post an ad, contact a seller,
  save ads, message, or place an order.
- Post an Ad verification: seller name, mobile number, phone age, purchase
  date, warranty / package card number + expiry, charger yes/no, IMEI last 4
  digits only (never the full IMEI in public), and labelled photos:
  Front, Back, Left Side, Right Side, Display On, Camera, Accessories, Box,
  IMEI / Serial Screenshot.
- Admin can delete any item, account or owner that is not suitable.
- Never invent prices, ratings, reviews or seller phone numbers.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in your Supabase values
npm run dev
```

Open http://localhost:3000
