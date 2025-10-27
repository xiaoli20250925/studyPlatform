export class CreemPayment {
  private apiKey: string;
  private secretKey: string;
  private baseUrl = 'https://api.creem.io/v1';

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_CREEM_API_KEY || '';
    this.secretKey = process.env.CREEM_SECRET_KEY || '';
  }

  async createPaymentSession(params: {
    amount: number;
    currency: string;
    userId: string;
    tier: 'monthly' | 'yearly';
    successUrl: string;
    cancelUrl: string;
  }) {
    const response = await fetch(`${this.baseUrl}/payment-sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.secretKey}`,
      },
      body: JSON.stringify({
        amount: params.amount,
        currency: params.currency,
        metadata: {
          user_id: params.userId,
          subscription_tier: params.tier,
        },
        success_url: params.successUrl,
        cancel_url: params.cancelUrl,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create payment session');
    }

    return response.json();
  }

  async verifyPayment(paymentId: string) {
    const response = await fetch(`${this.baseUrl}/payments/${paymentId}`, {
      headers: {
        'Authorization': `Bearer ${this.secretKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to verify payment');
    }

    return response.json();
  }

  async createSubscription(params: {
    userId: string;
    tier: 'monthly' | 'yearly';
    priceId: string;
  }) {
    const response = await fetch(`${this.baseUrl}/subscriptions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.secretKey}`,
      },
      body: JSON.stringify({
        customer_id: params.userId,
        price_id: params.priceId,
        metadata: {
          subscription_tier: params.tier,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create subscription');
    }

    return response.json();
  }

  async cancelSubscription(subscriptionId: string) {
    const response = await fetch(`${this.baseUrl}/subscriptions/${subscriptionId}/cancel`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.secretKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to cancel subscription');
    }

    return response.json();
  }
}

export const creemPayment = new CreemPayment();
