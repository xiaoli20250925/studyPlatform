'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import 'highlight.js/styles/github-dark.css';

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-lg prose-claude max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          h1: ({ ...props }) => (
            <h1 className="text-4xl font-bold text-claude-900 mt-8 mb-4" {...props} />
          ),
          h2: ({ ...props }) => (
            <h2 className="text-3xl font-bold text-claude-800 mt-6 mb-3" {...props} />
          ),
          h3: ({ ...props }) => (
            <h3 className="text-2xl font-semibold text-claude-800 mt-5 mb-2" {...props} />
          ),
          p: ({ ...props }) => (
            <p className="text-claude-700 leading-relaxed my-4" {...props} />
          ),
          a: ({ ...props }) => (
            <a
              className="text-primary-500 hover:text-primary-600 underline decoration-primary-300 hover:decoration-primary-500 transition-colors"
              {...props}
            />
          ),
          ul: ({ ...props }) => (
            <ul className="list-disc list-inside space-y-2 my-4 text-claude-700" {...props} />
          ),
          ol: ({ ...props }) => (
            <ol className="list-decimal list-inside space-y-2 my-4 text-claude-700" {...props} />
          ),
          blockquote: ({ ...props }) => (
            <blockquote
              className="border-l-4 border-primary-400 bg-claude-50 pl-4 py-2 my-4 italic text-claude-700"
              {...props}
            />
          ),
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            return match ? (
              <code className={className} {...props}>
                {children}
              </code>
            ) : (
              <code
                className="bg-claude-100 text-primary-700 px-1.5 py-0.5 rounded text-sm font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ ...props }) => (
            <pre
              className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto my-4"
              {...props}
            />
          ),
          img: ({ ...props }) => (
            <img className="rounded-lg shadow-md my-6 w-full" {...props} />
          ),
          table: ({ ...props }) => (
            <div className="overflow-x-auto my-6">
              <table className="min-w-full divide-y divide-claude-200" {...props} />
            </div>
          ),
          th: ({ ...props }) => (
            <th className="bg-claude-50 px-4 py-2 text-left text-sm font-semibold text-claude-800" {...props} />
          ),
          td: ({ ...props }) => (
            <td className="border-t border-claude-200 px-4 py-2 text-sm text-claude-700" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
