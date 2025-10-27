import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';
import { creemPayment } from '@/lib/creem';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const plan = searchParams.get('plan') as 'monthly' | 'yearly';

  if (!plan || (plan !== 'monthly' && plan !== 'yearly')) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const amount = plan === 'monthly'
    ? parseInt(process.env.NEXT_PUBLIC_MONTHLY_PRICE || '999')
    : parseInt(process.env.NEXT_PUBLIC_YEARLY_PRICE || '9999');

  try {
    const session = await creemPayment.createPaymentSession({
      amount,
      currency: 'USD',
      userId: user.id,
      tier: plan,
      successUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/api/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/pricing`,
    });

    return NextResponse.redirect(session.url);
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
