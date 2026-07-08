'use client';

import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';

interface NavLogoutButtonProps {
  className?: string;
}

export default function NavLogoutButton({ className }: NavLogoutButtonProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
    };

    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await supabase.auth.signOut();
    setIsLoggingOut(false);
    router.push('/');
    router.refresh();
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <button type="button" onClick={handleLogout} disabled={isLoggingOut} className={className}>
      <LogOut className="w-4 h-4" />
      {isLoggingOut ? 'Logging Out...' : 'Logout'}
    </button>
  );
}
