import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About - n8n Tutorial Hub',
  description: 'Learn about n8n Tutorial Hub, our mission, and how we help developers master workflow automation.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-claude-900 sm:text-5xl">
          About n8n Tutorial Hub
        </h1>
        
        <div className="mt-8 space-y-6 text-lg text-claude-600">
          <p>
            Welcome to n8n Tutorial Hub, your comprehensive resource for learning n8n workflow automation.
            We&apos;re dedicated to helping developers and automation enthusiasts master the art of 
            building powerful workflows.
          </p>

          <h2 className="text-2xl font-bold text-claude-900 mt-12 mb-4">
            Our Mission
          </h2>
          <p>
            Our mission is to make workflow automation accessible to everyone. Whether you&apos;re a beginner
            taking your first steps with n8n or an experienced developer looking to build complex integrations,
            we provide the tutorials, guides, and resources you need to succeed.
          </p>

          <h2 className="text-2xl font-bold text-claude-900 mt-12 mb-4">
            What We Offer
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Comprehensive tutorials from beginner to advanced levels</li>
            <li>Real-world workflow examples and use cases</li>
            <li>Best practices and optimization tips</li>
            <li>Regular updates with new content</li>
            <li>Community support and discussions</li>
          </ul>

          <h2 className="text-2xl font-bold text-claude-900 mt-12 mb-4">
            Why Choose Premium?
          </h2>
          <p>
            Our premium subscription unlocks advanced tutorials, exclusive content, and priority support.
            We invest heavily in creating high-quality, in-depth content that goes beyond the basics.
            Your subscription helps us continue producing valuable resources for the n8n community.
          </p>

          <h2 className="text-2xl font-bold text-claude-900 mt-12 mb-4">
            Get in Touch
          </h2>
          <p>
            Have questions, suggestions, or feedback? We&apos;d love to hear from you! Reach out to us at{' '}
            <a href="mailto:hello@n8nhub.com" className="text-primary-600 hover:text-primary-700 underline">
              hello@n8nhub.com
            </a>
          </p>

          <div className="mt-12 pt-8 border-t border-claude-200">
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-600 transition-all"
            >
              Start Learning →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
