'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Search, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import HomeButton from './HomeButton';
import SellWithUsButton from './SellWithUsButton';
import NavLogoutButton from './NavLogoutButton';

export default function AppHeader() {
  const pathname = usePathname();

  if (pathname === '/faqs') {
    return null;
  }

  if (pathname === '/map') {
    return (
      <header className="brand-gradient-bg text-white border-b-4 border-[#D74A57] sticky top-0 z-50">
        <div className="max-w-350 mx-auto px-5 py-3 lg:py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-white/35 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back To Home
          </Link>

          <span className="font-serif text-xs font-bold tracking-widest uppercase text-[#f3f4f8] [text-shadow:0_0_10px_rgba(255,255,255,0.55),0_0_24px_rgba(233,233,235,0.35)]">
            Shop Hop Search
          </span>
        </div>
      </header>
    );
  }

  return (
    <header className="brand-gradient-bg text-white border-b-4 border-[#D74A57] sticky top-0 z-50">
      <div className="max-w-350 mx-auto px-5 py-3 lg:py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 lg:gap-4">
          <Link href="/" className="inline-flex items-center" aria-label="Shop Hop home">
            <span className="relative block size-14 sm:size-16 md:size-20 lg:size-24 rounded-full overflow-hidden ring-2 ring-white/45 bg-white/10 backdrop-blur-sm shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
              <Image
                src="/logo2.png"
                alt="Shop Hop logo"
                fill
                sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, (max-width: 1024px) 80px, 96px"
                className="object-cover object-center"
                priority
              />
            </span>
          </Link>

          <span className="hidden lg:block font-serif text-xs font-bold tracking-widest uppercase text-[#f3f4f8] [text-shadow:0_0_10px_rgba(255,255,255,0.55),0_0_24px_rgba(233,233,235,0.35)]">
            Discover Your Style
          </span>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <HomeButton className="inline-flex items-center gap-2 border border-white/35 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors" />
          <Link
            href="/map"
            className="inline-flex items-center gap-2 border border-white/35 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors"
          >
            <Search className="w-4 h-4" />
            Search Shops
          </Link>
          <SellWithUsButton
            className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors"
          />
          <NavLogoutButton className="inline-flex items-center gap-2 border border-white/35 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors disabled:opacity-60" />
        </div>

        <details className="md:hidden relative">
          <summary className="list-none cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 transition-colors">
            <Menu className="w-5 h-5 text-white" />
          </summary>
          <div className="absolute right-0 mt-3 w-72 rounded-xl border border-white/20 bg-[#1f2867] p-4 shadow-2xl">
            <div className="space-y-2 mb-3">
              <HomeButton className="w-full inline-flex items-center justify-center gap-2 border border-white/35 text-white px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors" />
              <Link
                href="/map"
                className="w-full inline-flex items-center justify-center gap-2 border border-white/35 text-white px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors"
              >
                <Search className="w-4 h-4" />
                Search Shops
              </Link>
              <SellWithUsButton
                className="w-full inline-flex items-center justify-center gap-2 bg-white/15 border border-white/30 text-white px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors"
              />
              <NavLogoutButton className="w-full inline-flex items-center justify-center gap-2 border border-white/35 text-white px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-[#242159] transition-colors disabled:opacity-60" />
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
