'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LandingFooter() {
  const pathname = usePathname();

  if (pathname !== '/') {
    return null;
  }

  return (
    <footer className="bg-[#1F2554] text-white border-t border-[#8E87B8]/25">
      <div className="max-w-350 mx-auto px-5 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm font-sans">
          <p className="font-semibold tracking-wide text-white/90">Shop Hop</p>

          <nav className="flex items-center gap-4 text-white/75">
            <Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link>
            <a href="#" className="hover:text-white transition-colors">Phone</a>
            <a href="#" className="hover:text-white transition-colors">Email</a>
          </nav>

          <p className="text-white/65">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
