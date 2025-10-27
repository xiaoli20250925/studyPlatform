import { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Pricing - n8n Tutorial Hub',
  description: 'Choose the perfect plan to master n8n workflow automation. Free and premium options available.',
};

const plans = [
  {
    name: 'Free',
    id: 'free',
    price: 0,
    interval: 'forever',
    description: 'Perfect for getting started with n8n basics',
    features: [
      'Access to free tutorials',
      'Basic workflow examples',
      'Community support',
      'Weekly newsletter',
    ],
    cta: 'Get Started',
    href: '/login',
    highlighted: false,
  },
  {
    name: 'Monthly',
    id: 'monthly',
    price: parseInt(process.env.NEXT_PUBLIC_MONTHLY_PRICE || '999'),
    interval: 'month',
    description: 'Full access to all premium content',
    features: [
      'All free features',
      'Access to all premium tutorials',
      'Advanced workflow examples',
      'Priority support',
      'Downloadable templates',
      'Early access to new content',
      'Ad-free experience',
    ],
    cta: 'Subscribe Monthly',
    href: '/api/checkout?plan=monthly',
    highlighted: true,
  },
  {
    name: 'Yearly',
    id: 'yearly',
    price: parseInt(process.env.NEXT_PUBLIC_YEARLY_PRICE || '9999'),
    interval: 'year',
    description: 'Best value for serious learners',
    features: [
      'All monthly features',
      '2 months free (save 17%)',
      'Exclusive yearly content',
      'Private Discord community',
      '1-on-1 consultation (1 hour)',
      'Custom workflow review',
    ],
    cta: 'Subscribe Yearly',
    href: '/api/checkout?plan=yearly',
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-claude-900 sm:text-5xl">
            Choose Your Learning Path
          </h1>
          <p className="mt-6 text-lg leading-8 text-claude-600">
            Start with free tutorials or unlock everything with a premium subscription.
            Cancel anytime, no questions asked.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-3xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white ring-2 ring-primary-500 shadow-xl'
                  : 'bg-claude-50 ring-1 ring-claude-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-2xl font-bold ${
                      plan.highlighted ? 'text-white' : 'text-claude-900'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {plan.highlighted && (
                    <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  )}
                </div>
                <p
                  className={`mt-4 text-sm ${
                    plan.highlighted ? 'text-primary-100' : 'text-claude-600'
                  }`}
                >
                  {plan.description}
                </p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span
                    className={`text-5xl font-bold ${
                      plan.highlighted ? 'text-white' : 'text-claude-900'
                    }`}
                  >
                    {plan.price === 0 ? 'Free' : formatPrice(plan.price)}
                  </span>
                  {plan.price > 0 && (
                    <span
                      className={`text-sm font-semibold ${
                        plan.highlighted ? 'text-primary-100' : 'text-claude-600'
                      }`}
                    >
                      /{plan.interval}
                    </span>
                  )}
                </p>
                <ul
                  className={`mt-8 space-y-3 text-sm ${
                    plan.highlighted ? 'text-primary-100' : 'text-claude-600'
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check
                        className={`h-6 w-5 flex-none ${
                          plan.highlighted ? 'text-white' : 'text-primary-600'
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={plan.href}
                className={`mt-8 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-primary-50'
                    : 'bg-primary-500 text-white hover:bg-primary-600'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <div className="rounded-2xl bg-claude-50 p-8">
            <h2 className="text-2xl font-bold text-claude-900">
              Frequently Asked Questions
            </h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-base font-semibold text-claude-900">
                  Can I cancel my subscription anytime?
                </dt>
                <dd className="mt-2 text-sm text-claude-600">
                  Yes! You can cancel your subscription at any time from your dashboard.
                  You&apos;ll continue to have access until the end of your billing period.
                </dd>
              </div>
              <div>
                <dt className="text-base font-semibold text-claude-900">
                  What payment methods do you accept?
                </dt>
                <dd className="mt-2 text-sm text-claude-600">
                  We accept all major credit cards and debit cards through our secure
                  payment processor, Creem.
                </dd>
              </div>
              <div>
                <dt className="text-base font-semibold text-claude-900">
                  Do you offer refunds?
                </dt>
                <dd className="mt-2 text-sm text-claude-600">
                  We offer a 30-day money-back guarantee. If you&apos;re not satisfied
                  with the content, contact us within 30 days for a full refund.
                </dd>
              </div>
              <div>
                <dt className="text-base font-semibold text-claude-900">
                  Can I switch plans later?
                </dt>
                <dd className="mt-2 text-sm text-claude-600">
                  Yes! You can upgrade or downgrade your plan at any time. When upgrading,
                  you&apos;ll be charged the prorated amount. When downgrading, the change
                  takes effect at the end of your current billing period.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
