import Link from 'next/link';
import { ArrowRight, BookOpen, Zap, Lock } from 'lucide-react';
import { createClient } from '@/lib/supabase-server';
import ArticleCard from '@/components/ArticleCard';

export default async function Home() {
  const supabase = await createClient();
  
  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .limit(6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-claude-50 via-white to-primary-50 px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-claude-900 sm:text-7xl">
            Master <span className="text-primary-500">n8n</span> Workflow Automation
          </h1>
          <p className="mt-6 text-xl leading-8 text-claude-600 max-w-2xl mx-auto">
            Learn to build powerful automations with comprehensive tutorials, guides, and best practices.
            Start your automation journey today.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/tutorials"
              className="rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-600 transition-all hover:shadow-md inline-flex items-center gap-2"
            >
              Browse Tutorials
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/pricing"
              className="text-base font-semibold text-claude-900 hover:text-primary-600 inline-flex items-center gap-2"
            >
              View Pricing
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-claude-900 sm:text-4xl">
              Everything you need to master n8n
            </h2>
            <p className="mt-4 text-lg text-claude-600">
              From beginner basics to advanced workflows, we&apos;ve got you covered.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="relative rounded-2xl border border-claude-200 bg-claude-50 p-8 hover:border-primary-300 transition-colors">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary-100 p-3 mb-4">
                  <BookOpen className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-claude-900">Comprehensive Tutorials</h3>
                <p className="mt-2 text-claude-600">
                  Step-by-step guides covering all aspects of n8n workflow automation.
                </p>
              </div>
              <div className="relative rounded-2xl border border-claude-200 bg-claude-50 p-8 hover:border-primary-300 transition-colors">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary-100 p-3 mb-4">
                  <Zap className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-claude-900">Real-world Examples</h3>
                <p className="mt-2 text-claude-600">
                  Practical workflows and use cases you can implement immediately.
                </p>
              </div>
              <div className="relative rounded-2xl border border-claude-200 bg-claude-50 p-8 hover:border-primary-300 transition-colors">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary-100 p-3 mb-4">
                  <Lock className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-claude-900">Premium Content</h3>
                <p className="mt-2 text-claude-600">
                  Access advanced tutorials and exclusive workflows with our premium plans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-24 bg-claude-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-claude-900 sm:text-4xl">
              Latest Tutorials
            </h2>
            <p className="mt-4 text-lg text-claude-600">
              Discover our newest guides and stay up-to-date with n8n automation.
            </p>
          </div>
          
          {articles && articles.length > 0 ? (
            <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-16 max-w-2xl text-center">
              <p className="text-claude-600">No tutorials available yet. Check back soon!</p>
            </div>
          )}
          
          <div className="mt-12 text-center">
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 text-base font-semibold text-primary-600 hover:text-primary-700"
            >
              View all tutorials
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-600 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to level up your automation skills?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Join thousands of developers learning n8n workflow automation.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/pricing"
              className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-claude-50 transition-all"
            >
              Get started today
            </Link>
            <Link
              href="/tutorials"
              className="text-base font-semibold text-white hover:text-primary-100"
            >
              Browse free tutorials <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
