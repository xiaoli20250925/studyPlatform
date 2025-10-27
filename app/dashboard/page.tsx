import { redirect } from 'next/navigation';
import Link from 'next/link';
import { CreditCard, User, BookOpen, Calendar, Crown } from 'lucide-react';
import { createClient } from '@/lib/supabase-server';
import { formatDate } from '@/lib/utils';

export default async function DashboardPage() {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: payments } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5);

  const isPremium = profile?.subscription_tier !== 'free' && 
                    profile?.subscription_status === 'active';

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-claude-900">Dashboard</h1>
          <p className="mt-2 text-claude-600">
            Welcome back, {profile?.full_name || user.email}!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-12">
          {/* Subscription Card */}
          <div className="rounded-2xl border border-claude-200 bg-gradient-to-br from-claude-50 to-white p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-primary-100 p-2">
                <Crown className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-claude-900">Subscription</h3>
                <p className="text-sm text-claude-600">Current plan</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-claude-900 capitalize">
              {profile?.subscription_tier || 'Free'}
            </p>
            {isPremium && profile?.subscription_end_date && (
              <p className="mt-2 text-sm text-claude-600">
                Renews on {formatDate(profile.subscription_end_date)}
              </p>
            )}
            {!isPremium && (
              <Link
                href="/pricing"
                className="mt-4 inline-block text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                Upgrade to Premium →
              </Link>
            )}
          </div>

          {/* Profile Card */}
          <div className="rounded-2xl border border-claude-200 bg-gradient-to-br from-claude-50 to-white p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-primary-100 p-2">
                <User className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-claude-900">Profile</h3>
                <p className="text-sm text-claude-600">Account details</p>
              </div>
            </div>
            <p className="text-sm text-claude-700 break-all">{user.email}</p>
            <p className="mt-1 text-sm text-claude-600">
              Member since {formatDate(profile?.created_at || user.created_at)}
            </p>
          </div>

          {/* Quick Stats Card */}
          <div className="rounded-2xl border border-claude-200 bg-gradient-to-br from-claude-50 to-white p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-primary-100 p-2">
                <BookOpen className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-claude-900">Access</h3>
                <p className="text-sm text-claude-600">Content available</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-claude-900">
              {isPremium ? 'All Tutorials' : 'Free Only'}
            </p>
            <Link
              href="/tutorials"
              className="mt-4 inline-block text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              Browse Tutorials →
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-claude-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/tutorials"
              className="flex items-center gap-3 rounded-xl border border-claude-200 bg-white p-4 hover:border-primary-300 hover:shadow-sm transition-all"
            >
              <BookOpen className="h-5 w-5 text-primary-600" />
              <span className="font-medium text-claude-900">Browse Tutorials</span>
            </Link>
            <Link
              href="/pricing"
              className="flex items-center gap-3 rounded-xl border border-claude-200 bg-white p-4 hover:border-primary-300 hover:shadow-sm transition-all"
            >
              <CreditCard className="h-5 w-5 text-primary-600" />
              <span className="font-medium text-claude-900">
                {isPremium ? 'Manage Subscription' : 'Upgrade Plan'}
              </span>
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-xl border border-claude-200 bg-white p-4 hover:border-primary-300 hover:shadow-sm transition-all"
            >
              <User className="h-5 w-5 text-primary-600" />
              <span className="font-medium text-claude-900">Edit Profile</span>
            </Link>
          </div>
        </div>

        {/* Payment History */}
        {payments && payments.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-claude-900 mb-4">
              Payment History
            </h2>
            <div className="overflow-hidden rounded-xl border border-claude-200 bg-white">
              <table className="min-w-full divide-y divide-claude-200">
                <thead className="bg-claude-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-claude-700 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-claude-700 uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-claude-700 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-claude-700 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-claude-200">
                  {payments.map((payment) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-claude-900">
                        {formatDate(payment.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-claude-900 capitalize">
                        {payment.subscription_tier}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-claude-900">
                        ${(payment.amount / 100).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                            payment.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : payment.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
