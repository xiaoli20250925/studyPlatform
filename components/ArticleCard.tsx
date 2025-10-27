import Link from 'next/link';
import Image from 'next/image';
import { Clock, Lock } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Article } from '@/lib/types';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block overflow-hidden rounded-xl border border-claude-200 bg-white shadow-sm transition-all hover:shadow-md hover:border-primary-300"
    >
      {article.cover_image && (
        <div className="relative aspect-video overflow-hidden bg-claude-100">
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          {article.is_premium && (
            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-primary-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
              <Lock className="h-3 w-3" />
              Premium
            </div>
          )}
        </div>
      )}
      
      <div className="p-6">
        {article.category && (
          <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
            {article.category}
          </span>
        )}
        
        <h3 className="mt-3 text-xl font-bold text-claude-900 group-hover:text-primary-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        
        {article.description && (
          <p className="mt-2 text-sm text-claude-600 line-clamp-2">
            {article.description}
          </p>
        )}
        
        <div className="mt-4 flex items-center gap-4 text-xs text-claude-500">
          <time dateTime={article.published_at || article.created_at}>
            {formatDate(article.published_at || article.created_at)}
          </time>
          {article.reading_time && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{article.reading_time} min read</span>
            </div>
          )}
        </div>
        
        {article.tags && article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-claude-600 hover:text-primary-600 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
