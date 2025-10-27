'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <button
      onClick={handleSignOut}
      className={className || "flex items-center gap-2 text-sm font-medium text-claude-700 hover:text-primary-500"}
    >
      <LogOut className="h-4 w-4" />
      Sign out
    </button>
  );
}
