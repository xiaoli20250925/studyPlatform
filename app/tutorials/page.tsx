import { Metadata } from 'next';
import { createClient } from '@/lib/supabase-server';
import ArticleCard from '@/components/ArticleCard';

export const metadata: Metadata = {
  title: 'n8n Tutorials - Learn Workflow Automation',
  description: 'Browse our comprehensive collection of n8n workflow automation tutorials, from beginner to advanced.',
};

export default async function TutorialsPage() {
  const supabase = await createClient();
  
  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  const categories = articles
    ? Array.from(new Set(articles.map(a => a.category).filter(Boolean)))
    : [];

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-claude-900 sm:text-5xl">
            n8n Tutorials
          </h1>
          <p className="mt-4 text-lg text-claude-600">
            Explore our comprehensive library of workflow automation tutorials.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            <button className="rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-200 transition-colors">
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className="rounded-full bg-claude-100 px-4 py-2 text-sm font-medium text-claude-700 hover:bg-claude-200 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {articles && articles.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl text-center py-12">
            <p className="text-lg text-claude-600">
              No tutorials available yet. Check back soon for new content!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
