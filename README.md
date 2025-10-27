# n8n Tutorial Hub

A modern, SEO-optimized tutorial platform for n8n workflow automation, built with Next.js 14, Supabase, and deployed on Vercel.

## Features

- 🎨 **Claude-inspired Design** - Clean, minimal UI with warm color palette
- 📝 **Markdown Content** - Write and display tutorials in markdown format
- 💳 **Subscription System** - Free, Monthly, and Yearly plans
- 🔒 **Content Paywall** - Premium content access control
- 💰 **Payment Integration** - Creem.io payment processing
- 🔐 **Authentication** - Supabase Auth for user management
- 📊 **User Dashboard** - Subscription management and payment history
- 🎯 **SEO Optimized** - Built-in SEO best practices with next-seo
- 📱 **Mobile Responsive** - Fully responsive design for all devices
- 🚀 **Performance** - Server-side rendering with Next.js 14

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payment**: Creem.io
- **Markdown**: react-markdown with syntax highlighting
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- A Creem.io account for payments
- A Vercel account for deployment

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
- `NEXT_PUBLIC_CREEM_API_KEY` - Your Creem.io API key
- `CREEM_SECRET_KEY` - Your Creem.io secret key
- `NEXT_PUBLIC_SITE_URL` - Your site URL
- `NEXT_PUBLIC_MONTHLY_PRICE` - Monthly subscription price in cents (e.g., 999 for $9.99)
- `NEXT_PUBLIC_YEARLY_PRICE` - Yearly subscription price in cents (e.g., 9999 for $99.99)

4. Set up the database:

Run the SQL schema in your Supabase SQL editor:

```bash
# Copy the contents of supabase/schema.sql
# Paste and execute in Supabase SQL Editor
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Database Schema

The application uses the following main tables:

- **profiles** - User profiles and subscription information
- **articles** - Tutorial content stored as markdown
- **payments** - Payment transaction records
- **article_views** - Analytics tracking for article views

See `supabase/schema.sql` for the complete database schema.

## Project Structure

```
project/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── checkout/       # Payment checkout
│   │   └── payment-success/# Payment success handler
│   ├── articles/           # Article pages
│   ├── dashboard/          # User dashboard
│   ├── login/             # Login page
│   ├── pricing/           # Pricing page
│   ├── tutorials/         # Tutorial listing
│   └── layout.tsx         # Root layout
├── components/             # React components
│   ├── ArticleCard.tsx    # Article preview card
│   ├── Footer.tsx         # Site footer
│   ├── Header.tsx         # Site header
│   ├── MarkdownContent.tsx # Markdown renderer
│   ├── Paywall.tsx        # Premium content paywall
│   └── SignOutButton.tsx  # Sign out button
├── lib/                    # Utility functions
│   ├── creem.ts           # Creem payment integration
│   ├── supabase.ts        # Supabase client
│   ├── supabase-server.ts # Supabase server client
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Helper functions
└── supabase/              # Database
    └── schema.sql         # Database schema
```

## Content Management

### Adding Articles

Articles are stored in the `articles` table in Supabase. To add a new article:

1. Insert a new row in the `articles` table with:
   - `slug`: URL-friendly identifier
   - `title`: Article title
   - `description`: Brief description
   - `content`: Full markdown content
   - `is_premium`: true for premium, false for free
   - `is_published`: true to make it visible
   - `category`: Article category
   - `tags`: Array of tags
   - SEO fields (seo_title, seo_description, seo_keywords)

2. The article will automatically appear on the site once published.

### Markdown Features

The markdown renderer supports:
- Headers (h1-h6)
- Lists (ordered and unordered)
- Links and images
- Code blocks with syntax highlighting
- Tables
- Blockquotes
- GitHub Flavored Markdown (GFM)

## Payment Integration

The site integrates with Creem.io for payment processing:

1. Users select a plan on the pricing page
2. Clicking "Subscribe" creates a Creem checkout session
3. After successful payment, the webhook updates the user's subscription
4. Users can manage their subscription from the dashboard

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import the project in Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. Configure environment variables in Vercel:
   - Go to Project Settings > Environment Variables
   - Add all variables from `.env.local`

4. Deploy:
```bash
# Vercel will automatically deploy on push
git push origin main
```

### Supabase Setup

1. Create a new project in Supabase
2. Run the SQL schema from `supabase/schema.sql`
3. Enable email authentication in Supabase Auth settings
4. Configure email templates (optional)
5. Set up any custom domains or redirects

## SEO Optimization

The site includes several SEO optimizations:

- Server-side rendering for all pages
- Dynamic meta tags per article
- Open Graph and Twitter Card tags
- Semantic HTML structure
- Sitemap generation (add `sitemap.xml`)
- Robots.txt configuration

## Google Ads Integration

To add Google Ads:

1. Get your Google Ads client ID
2. Add it to your environment variables
3. Place ad units in strategic locations (sidebar, between content, etc.)

## Customization

### Styling

The site uses Tailwind CSS with custom colors inspired by Claude:

- **Primary colors**: Warm orange tones (#f1740b)
- **Claude colors**: Warm beige/brown tones
- All colors defined in `tailwind.config.ts`

### Logo and Branding

- Update the logo in the Header component
- Customize the site name in environment variables
- Add your favicon to the `/public` folder

## License

MIT License - feel free to use for your own projects!

## Support

For issues or questions:
- Open an issue on GitHub
- Contact support@yourdomain.com

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
