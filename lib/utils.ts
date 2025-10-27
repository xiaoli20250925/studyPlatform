import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount / 100);
}

export function getSubscriptionEndDate(tier: 'monthly' | 'yearly'): Date {
  const now = new Date();
  if (tier === 'monthly') {
    now.setMonth(now.getMonth() + 1);
  } else {
    now.setFullYear(now.getFullYear() + 1);
  }
  return now;
}

export function isSubscriptionActive(profile: { subscription_status: string; subscription_end_date: string | null }): boolean {
  if (profile.subscription_status !== 'active') return false;
  if (!profile.subscription_end_date) return false;
  return new Date(profile.subscription_end_date) > new Date();
}

export function canAccessPremiumContent(profile: { subscription_tier: string; subscription_status: string; subscription_end_date: string | null } | null): boolean {
  if (!profile) return false;
  if (profile.subscription_tier === 'free') return false;
  return isSubscriptionActive(profile);
}
