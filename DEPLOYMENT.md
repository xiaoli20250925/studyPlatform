# Deployment Guide

This guide will walk you through deploying the n8n Tutorial Hub to Vercel with Supabase.

## Prerequisites

- GitHub account with your repository
- Vercel account (free tier is fine)
- Supabase account (free tier is fine)
- Creem.io account for payments

## Step 1: Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be provisioned (takes 1-2 minutes)
3. Go to the SQL Editor in your Supabase dashboard
4. Copy the entire contents of `supabase/schema.sql`
5. Paste it into the SQL Editor and click "Run"
6. Verify the tables were created in the Table Editor

### Get Supabase Credentials

1. Go to Project Settings > API
2. Copy your Project URL (starts with https://xxx.supabase.co)
3. Copy your `anon` public key
4. Copy your `service_role` secret key (under "Project API keys")

### Configure Authentication

1. Go to Authentication > Providers
2. Enable Email provider
3. Configure email templates (optional but recommended):
   - Go to Authentication > Email Templates
   - Customize the confirmation and reset password emails

### Set up Row Level Security (RLS)

The schema already includes RLS policies, but verify they're enabled:
1. Go to Authentication > Policies
2. Ensure all tables have policies enabled

## Step 2: Set up Creem.io

1. Go to [creem.io](https://creem.io) and sign up
2. Create a new account/merchant
3. Get your API keys:
   - Public API Key (for frontend)
   - Secret Key (for backend)
4. Set up your products:
   - Monthly Plan ($9.99 or your chosen price)
   - Yearly Plan ($99.99 or your chosen price)
5. Configure webhooks (we'll add the URL after Vercel deployment)

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and log in
2. Click "Add New..." > "Project"
3. Import your Git repository
4. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
5. Click "Deploy" (it will fail first time - that's okay)

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts
```

## Step 4: Configure Environment Variables in Vercel

1. Go to your project in Vercel
2. Click Settings > Environment Variables
3. Add the following variables:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Creem Payments
NEXT_PUBLIC_CREEM_API_KEY=your_creem_public_key
CREEM_SECRET_KEY=your_creem_secret_key

# Google Ads (Optional)
NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID=your_google_ads_id

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=n8n Tutorial Hub
NEXT_PUBLIC_SITE_DESCRIPTION=Learn n8n workflow automation

# Pricing (in cents)
NEXT_PUBLIC_MONTHLY_PRICE=999
NEXT_PUBLIC_YEARLY_PRICE=9999
```

4. Click "Save"
5. Redeploy your application:
   - Go to Deployments tab
   - Click "..." on the latest deployment
   - Click "Redeploy"

## Step 5: Configure Supabase Redirect URLs

1. Go to your Supabase project
2. Navigate to Authentication > URL Configuration
3. Add your Vercel URL to the Site URL
4. Add redirect URLs:
   - `https://your-domain.vercel.app/auth/callback`
   - `https://your-domain.vercel.app/dashboard`
   - `http://localhost:3000/auth/callback` (for local development)

## Step 6: Configure Creem Webhooks

1. Go to your Creem dashboard
2. Navigate to Developers > Webhooks
3. Add a new webhook:
   - URL: `https://your-domain.vercel.app/api/webhooks/creem`
   - Events: Select payment-related events (payment.succeeded, subscription.created, etc.)
4. Copy the webhook secret
5. Add it to Vercel environment variables:
   ```
   CREEM_WEBHOOK_SECRET=your_webhook_secret
   ```

## Step 7: Custom Domain (Optional)

1. In Vercel, go to Settings > Domains
2. Add your custom domain
3. Configure DNS as instructed by Vercel
4. Update environment variables:
   ```
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```
5. Update Supabase redirect URLs with your new domain

## Step 8: Add Initial Content

You can add articles directly through Supabase:

1. Go to your Supabase Table Editor
2. Select the `articles` table
3. Click "Insert row"
4. Fill in the fields:
   ```
   slug: getting-started-with-n8n
   title: Getting Started with n8n
   description: A beginner's guide to n8n workflow automation
   content: # Your markdown content here
   is_premium: false
   is_published: true
   category: Getting Started
   tags: ["beginner", "tutorial", "basics"]
   ```
5. Save the row

Or create an admin panel (recommended for production).

## Step 9: Testing

1. Visit your deployed site
2. Test the following:
   - [ ] Homepage loads correctly
   - [ ] Can view free articles
   - [ ] Can create an account
   - [ ] Can log in
   - [ ] Premium content shows paywall
   - [ ] Can access pricing page
   - [ ] Payment flow works (test mode)
   - [ ] Dashboard shows subscription status
   - [ ] Can log out

## Step 10: Production Checklist

Before going live:

- [ ] Add real content (at least 5-10 articles)
- [ ] Test payment flow with real transactions
- [ ] Set up custom domain
- [ ] Configure SSL certificate (automatic with Vercel)
- [ ] Add Google Analytics or similar
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Create privacy policy and terms of service pages
- [ ] Test on multiple devices and browsers
- [ ] Set up backup strategy for Supabase
- [ ] Configure email templates in Supabase
- [ ] Set up Google Ads (if applicable)
- [ ] Submit sitemap to Google Search Console
- [ ] Test SEO with tools like Lighthouse

## Monitoring and Maintenance

### Vercel Analytics
- Enable Analytics in your Vercel dashboard
- Monitor performance and visitor data

### Supabase Monitoring
- Check database usage in Supabase dashboard
- Monitor authentication logs
- Set up alerts for errors

### Payment Monitoring
- Regularly check Creem dashboard for failed payments
- Monitor subscription renewals
- Handle customer support issues

## Troubleshooting

### Build Failures
- Check build logs in Vercel
- Verify environment variables are set correctly
- Ensure all dependencies are in package.json

### Database Connection Issues
- Verify Supabase URL and keys are correct
- Check if Supabase project is active
- Review Supabase logs

### Authentication Problems
- Verify redirect URLs in Supabase
- Check email provider settings
- Review authentication logs

### Payment Issues
- Verify Creem API keys
- Check webhook configuration
- Review payment logs in Creem dashboard

## Scaling

As your site grows:

1. **Supabase**: Upgrade to Pro plan for better performance
2. **Vercel**: Upgrade to Pro for advanced features
3. **CDN**: Use Vercel's edge network (included)
4. **Database**: Add indexes for frequently queried fields
5. **Caching**: Implement ISR (Incremental Static Regeneration) for articles

## Support

Need help? Check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Creem Documentation](https://creem.io/docs)
