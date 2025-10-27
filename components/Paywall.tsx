'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';

interface PaywallProps {
  title?: string;
  message?: string;
}

export default function Paywall({ 
  title = 'Premium Content', 
  message = 'This content is available to premium subscribers only.' 
}: PaywallProps) {
  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-claude-200 bg-gradient-to-br from-claude-50 to-primary-50 p-8 sm:p-12">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent" />
      
      <div className="relative flex flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center justify-center rounded-full bg-primary-100 p-4">
          <Lock className="h-8 w-8 text-primary-600" />
        </div>
        
        <h3 className="mb-3 text-2xl font-bold text-claude-900">
          {title}
        </h3>
        
        <p className="mb-8 max-w-md text-lg text-claude-600">
          {message}
        </p>
        
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-600 transition-all hover:shadow-md"
          >
            View Pricing Plans
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-lg border border-claude-300 bg-white px-6 py-3 text-base font-semibold text-claude-700 shadow-sm hover:bg-claude-50 transition-all"
          >
            Sign In
          </Link>
        </div>
        
        <p className="mt-6 text-sm text-claude-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary-500 hover:text-primary-600">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
