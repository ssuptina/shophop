'use client';

import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-[#002147] border border-white/30 text-white px-5 py-2 text-xs uppercase tracking-widest font-bold hover:bg-[#001634] transition-colors"
    >
      Logout
    </button>
  );
}