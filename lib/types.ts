export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_tier: 'free' | 'monthly' | 'yearly';
  subscription_status: 'active' | 'inactive' | 'cancelled' | 'expired';
  subscription_start_date: string | null;
  subscription_end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content: string;
  cover_image: string | null;
  author_id: string | null;
  is_premium: boolean;
  is_published: boolean;
  views: number;
  category: string | null;
  tags: string[] | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string[] | null;
  reading_time: number | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export interface Payment {
  id: string;
  user_id: string;
  creem_payment_id: string;
  amount: number;
  currency: string;
  subscription_tier: 'monthly' | 'yearly';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: string;
  updated_at: string;
}

export type SubscriptionTier = 'free' | 'monthly' | 'yearly';

export interface PricingPlan {
  id: SubscriptionTier;
  name: string;
  price: number;
  interval: string;
  features: string[];
  popular?: boolean;
}
