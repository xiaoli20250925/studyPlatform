import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';
import { creemPayment } from '@/lib/creem';
import { getSubscriptionEndDate } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const sessionId = searchParams.get('session_id');

  if (!sessionId) {
    return NextResponse.redirect(new URL('/dashboard?error=invalid_session', request.url));
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    // Verify payment with Creem
    const payment = await creemPayment.verifyPayment(sessionId);

    if (payment.status === 'completed') {
      const tier = payment.metadata.subscription_tier as 'monthly' | 'yearly';
      const endDate = getSubscriptionEndDate(tier);

      // Update user profile
      await supabase
        .from('profiles')
        .update({
          subscription_tier: tier,
          subscription_status: 'active',
          subscription_start_date: new Date().toISOString(),
          subscription_end_date: endDate.toISOString(),
        })
        .eq('id', user.id);

      // Record payment
      await supabase.from('payments').insert({
        user_id: user.id,
        creem_payment_id: sessionId,
        amount: payment.amount,
        currency: payment.currency,
        subscription_tier: tier,
        status: 'completed',
      });

      return NextResponse.redirect(
        new URL('/dashboard?success=subscription_activated', request.url)
      );
    } else {
      return NextResponse.redirect(
        new URL('/dashboard?error=payment_failed', request.url)
      );
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.redirect(
      new URL('/dashboard?error=verification_failed', request.url)
    );
  }
}
