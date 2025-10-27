import { createClient } from '@/lib/supabase-server';

export async function GET() {
  const supabase = await createClient();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const { data: articles } = await supabase
    .from('articles')
    .select('slug, updated_at, published_at')
    .eq('is_published', true);

  const staticPages: Array<{
    url: string;
    changefreq: string;
    priority: number;
    lastmod?: string;
  }> = [
    { url: '', changefreq: 'daily', priority: 1.0 },
    { url: '/tutorials', changefreq: 'daily', priority: 0.9 },
    { url: '/pricing', changefreq: 'monthly', priority: 0.8 },
    { url: '/about', changefreq: 'monthly', priority: 0.5 },
  ];

  const articlePages = articles?.map((article) => ({
    url: `/articles/${article.slug}`,
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: article.updated_at || article.published_at,
  })) || [];

  const allPages = [...staticPages, ...articlePages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    ${page.lastmod ? `<lastmod>${new Date(page.lastmod).toISOString()}</lastmod>` : ''}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate',
    },
  });
}
