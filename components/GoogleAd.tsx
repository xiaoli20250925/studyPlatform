'use client';

import { useEffect } from 'react';

interface GoogleAdProps {
  slot: string;
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  style?: React.CSSProperties;
}

export default function GoogleAd({ slot, format = 'auto', style }: GoogleAdProps) {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (error) {
      console.error('Google Ads error:', error);
    }
  }, []);

  if (!process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID) {
    return null;
  }

  return (
    <div className="google-ad-container" style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
