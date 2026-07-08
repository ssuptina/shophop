'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, User, ShoppingCart, MapPin, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function UserNavMenu() {
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="bg-[#A50000] text-white px-4 py-2 flex items-center gap-2 uppercase tracking-wider text-xs font-bold hover:bg-[#8a0000] transition-colors shadow-md"
        aria-expanded={open}
        aria-label="Open user menu"
      >
        <Menu className="w-4 h-4" />
        Menu
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-[#fdfbf6] border border-[#002147]/30 shadow-xl z-50 overflow-hidden">
          <div className="p-2">
            <Link
              href="/edit-profile"
              onClick={() => setOpen(false)}
              className="w-full px-3 py-2 text-sm text-[#1A1A1A] hover:bg-[#efe8d9] flex items-center gap-2"
            >
              <User className="w-4 h-4 text-[#002147]" />
              Edit Profile
            </Link>
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="w-full px-3 py-2 text-sm text-[#1A1A1A] hover:bg-[#efe8d9] flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4 text-[#002147]" />
              Add to Cart / Cart
            </Link>
            <Link
              href="/visit-offline"
              onClick={() => setOpen(false)}
              className="w-full px-3 py-2 text-sm text-[#1A1A1A] hover:bg-[#efe8d9] flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#002147]" />
              Visit Shop Offline
            </Link>

            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="mt-1 w-full px-3 py-2 text-sm text-[#A50000] hover:bg-[#f9e9e9] flex items-center gap-2 disabled:opacity-60"
            >
              <LogOut className="w-4 h-4" />
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
