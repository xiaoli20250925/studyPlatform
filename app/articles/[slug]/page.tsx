import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase-server';
import MarkdownContent from '@/components/MarkdownContent';
import Paywall from '@/components/Paywall';
import { formatDate, canAccessPremiumContent } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.description,
    keywords: article.seo_keywords,
    openGraph: {
      title: article.title,
      description: article.description || '',
      type: 'article',
      publishedTime: article.published_at || article.created_at,
      images: article.cover_image ? [{ url: article.cover_image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description || '',
      images: article.cover_image ? [article.cover_image] : [],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!article) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    profile = data;
  }

  const hasAccess = !article.is_premium || canAccessPremiumContent(profile);

  // Increment view count
  await supabase
    .from('articles')
    .update({ views: article.views + 1 })
    .eq('id', article.id);

  // Split content for premium articles
  const previewLength = 500;
  const showPreview = article.is_premium && !hasAccess;
  const contentToShow = showPreview
    ? article.content.substring(0, previewLength) + '...'
    : article.content;

  return (
    <article className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <Link
          href="/tutorials"
          className="inline-flex items-center gap-2 text-sm font-medium text-claude-600 hover:text-primary-600 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to tutorials
        </Link>

        {article.category && (
          <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-700">
            {article.category}
          </span>
        )}

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-claude-900 sm:text-5xl">
          {article.title}
        </h1>

        {article.description && (
          <p className="mt-6 text-xl text-claude-600">
            {article.description}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-claude-500">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <time dateTime={article.published_at || article.created_at}>
              {formatDate(article.published_at || article.created_at)}
            </time>
          </div>
          {article.reading_time && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{article.reading_time} min read</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span>{article.views} views</span>
          </div>
        </div>

        {article.cover_image && (
          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl bg-claude-100">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="mt-12">
          <MarkdownContent content={contentToShow} />
        </div>

        {showPreview && (
          <div className="mt-8">
            <Paywall
              title="Continue Reading"
              message="Unlock this premium tutorial and get access to all our exclusive content."
            />
          </div>
        )}

        {article.tags && article.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-claude-200">
            <h3 className="text-sm font-semibold text-claude-700 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full bg-claude-100 px-3 py-1 text-sm text-claude-700 hover:bg-claude-200 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
