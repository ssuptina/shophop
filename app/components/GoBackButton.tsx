'use client';

import { ArrowLeft } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { popToPreviousRoute } from './RouteHistoryTracker';

interface GoBackButtonProps {
  className?: string;
}

export default function GoBackButton({ className }: GoBackButtonProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleGoBack = () => {
    if (pathname === '/map') {
      router.push('/');
      return;
    }

    const previousRoute = popToPreviousRoute();
    if (previousRoute) {
      router.push(previousRoute);
      return;
    }

    router.push('/');
  };

  if (pathname === '/' || pathname === '/map') {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleGoBack}
      className={className}
    >
      <ArrowLeft className="w-4 h-4" />
      Go Back
    </button>
  );
}
