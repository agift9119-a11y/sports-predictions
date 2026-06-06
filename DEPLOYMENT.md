# Deployment Guide

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Fill in your Supabase credentials and PayHero API keys

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser.

## Building for Production

```bash
npm run build
npm run start
```

## Deploying to Vercel

### Prerequisites
- GitHub repository with this code
- Vercel account (https://vercel.com)
- Supabase and PayHero API credentials

### Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit: Auth and subscription system"
   git push origin main
   ```

2. **Deploy on Vercel:**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Add environment variables from `.env.example`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `PAYHERO_BASIC_AUTH_TOKEN` (or username/password)
     - `PAYHERO_API_KEY`
     - `PAYHERO_ACCOUNT_ID`
     - `PAYHERO_DEFAULT_CHANNEL_ID`
     - `PAYHERO_CHECKOUT_URL`
     - `NEXT_PUBLIC_APP_URL` (your Vercel domain)
   - Click Deploy

### Update App URL
After deployment, update `NEXT_PUBLIC_APP_URL` to your Vercel domain in Vercel settings.

## Environment Variables Reference

See `.env.example` for all required variables.

- **Supabase**: Authentication service (https://supabase.com)
- **PayHero/Lipwa**: Payment gateway (https://payhero.co.ke)

## Troubleshooting

- **Build fails**: Ensure all environment variables are set in Vercel
- **Auth issues**: Check Supabase URL and API key are correct
- **Payment errors**: Verify PayHero credentials and account ID

## Project Structure

```
src/
├── app/
│   ├── api/payhero/checkout/    # Payment API route
│   ├── login/                    # Login page
│   ├── signup/                   # Signup page
│   ├── subscribe/                # Subscription page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── lib/
│   └── supabaseClient.ts         # Supabase initialization
```

## Features

- **Authentication**: Email/password signup and login via Supabase
- **Subscriptions**: 4 pricing tiers (Daily, Weekly, Monthly, Yearly)
- **Payments**: PayHero integration for KES payments
- **UI**: Modern dark theme with glassmorphism effects
