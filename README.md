# Sports Analysis - Premium Sports Predictions Platform

A modern Next.js web application providing premium sports analysis and predictions via subscription. Built with React, TypeScript, Supabase authentication, and PayHero payment integration.

## Features

✨ **User Authentication**
- Email/password signup and login
- Secure password validation (8+ characters)
- Supabase-powered auth

💰 **Subscription Management**
- 4 flexible pricing tiers:
  - Daily: KSh 200
  - Weekly: KSh 1,000
  - Monthly: KSh 3,000 (Popular)
  - Yearly: KSh 5,000
- One-click subscription activation

💳 **Payment Processing**
- Integrated PayHero/Lipwa payment gateway
- Bank payment support (NCBA LOOP)
- Secure checkout flow

🎨 **Modern UI**
- Dark theme with gradient background
- Glassmorphism design elements
- Responsive layout
- Smooth transitions and animations

## Tech Stack

- **Framework**: Next.js 16.2.7
- **Runtime**: React 19.2.4
- **Language**: TypeScript
- **Auth**: Supabase (@supabase/supabase-js)
- **Payments**: PayHero/Lipwa API
- **Styling**: CSS-in-JS (inline styles)

## Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- PayHero API credentials

### Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd sports-analysis
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your credentials:
   - Supabase URL and API key
   - PayHero credentials and account ID

4. Run development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment instructions to Vercel.

**Quick Deploy to Vercel:**
```bash
npm install -g vercel
vercel
```

## Project Structure

```
src/
├── app/
│   ├── api/payhero/checkout/    # Payment API endpoint
│   ├── login/page.tsx            # Login page
│   ├── signup/page.tsx           # Signup page
│   ├── subscribe/page.tsx        # Subscription page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage/landing
│   └── globals.css
├── lib/
│   └── supabaseClient.ts         # Supabase client init
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Environment Variables

See `.env.example` for complete variable reference.

**Required:**
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `PAYHERO_ACCOUNT_ID` - PayHero merchant account ID
- `PAYHERO_CHECKOUT_URL` - PayHero API base URL

**Authentication (choose one):**
- `PAYHERO_BASIC_AUTH_TOKEN` - Basic auth token, OR
- `PAYHERO_API_USERNAME` + `PAYHERO_API_PASSWORD`, OR
- `PAYHERO_API_KEY` - Bearer token

## Pages

- **/** - Landing page with pricing overview
- **/login** - User login
- **/signup** - New account creation
- **/subscribe** - Plan selection and checkout
- **/api/payhero/checkout** - Payment processing API

## Authentication Flow

1. User signs up with email/password
2. Supabase creates account
3. User logs in
4. Selects subscription plan
5. PayHero processes payment
6. Subscription activated

## Troubleshooting

**Build fails**: Check all environment variables are set
**Auth errors**: Verify Supabase credentials
**Payment issues**: Check PayHero API keys and account ID

## License

MIT

## Support

For issues or questions, open a GitHub issue.

# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
