import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { createClient } from '@/lib/supabase-server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "n8n Tutorial Hub - Master Workflow Automation",
  description: "Learn n8n workflow automation with comprehensive tutorials, guides, and best practices. Start building powerful automations today.",
  keywords: ["n8n", "workflow automation", "no-code", "automation tutorials", "n8n tutorials"],
  authors: [{ name: "n8n Tutorial Hub" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "n8n Tutorial Hub",
    title: "n8n Tutorial Hub - Master Workflow Automation",
    description: "Learn n8n workflow automation with comprehensive tutorials, guides, and best practices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "n8n Tutorial Hub - Master Workflow Automation",
    description: "Learn n8n workflow automation with comprehensive tutorials, guides, and best practices.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    profile = data;
  }

  return (
    <html lang="en">
      <head>
        {process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-claude-900`}
      >
        <div className="flex min-h-screen flex-col">
          <Header user={profile} />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
