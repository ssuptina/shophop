'use client';

import Link from 'next/link';
import { House } from 'lucide-react';
import { usePathname } from 'next/navigation';

interface HomeButtonProps {
  className?: string;
}

export default function HomeButton({ className }: HomeButtonProps) {
  const pathname = usePathname();

  if (pathname === '/') {
    return null;
  }

  return (
    <Link href="/" className={className}>
      <House className="w-4 h-4" />
      Home
    </Link>
  );
}
