'use client';

import Link from 'next/link';
import { ShoppingBasket } from 'lucide-react';

interface SellWithUsButtonProps {
  className?: string;
}

export default function SellWithUsButton({ className }: SellWithUsButtonProps) {
  return (
    <Link href="/sell-with-us" className={className}>
      <ShoppingBasket className="w-4 h-4" />
      Marketplace
    </Link>
  );
}
