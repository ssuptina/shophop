'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import LogoutButton from './LogoutButton';

export default function AuthButtons() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isLoggedIn) {
    return (
      <div className="flex gap-4 items-center">
        <Link
          href="/dashboard"
          className="bg-[#A50000] text-white px-6 py-2 uppercase tracking-widest text-xs font-bold hover:bg-[#8a0000] transition-colors"
        >
          Dashboard
        </Link>
        <LogoutButton />
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="bg-[#A50000] text-white px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-[#8a0000] transition-colors shadow-sm"
    >
      Sign In
    </Link>
  );
}