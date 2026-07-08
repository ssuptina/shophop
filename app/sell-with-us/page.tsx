'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BadgeCheck, ShoppingBag, ShoppingCart, ChevronRight } from 'lucide-react';

export default function SellWithUsPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  const features = [
    {
      icon: ShoppingBag,
      title: 'Sell Option',
      text: 'List your clothes in the marketplace and reach buyers across all categories.',
    },
    {
      icon: ShoppingCart,
      title: 'Buy Option',
      text: 'Buyers can discover items and purchase by directly contacting shops via call or email.',
    },
    {
      icon: BadgeCheck,
      title: 'Promote Option',
      text: 'Partners can promote selected Shop Hop products and sell them as approved resellers.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F3]">
      <section className="max-w-350 mx-auto px-5 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] gap-8 items-start">
          <div className="max-w-xl">
            <div className="space-y-4">
              {features.map((item) => (
                <article
                  key={item.title}
                  className="border border-[#1E2B7A]/20 bg-linear-to-br from-[#F7F6F3] to-[#ece9f2] rounded-xl p-4 md:p-5"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1E2B7A] text-white flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-[#1E2B7A] text-xl md:text-2xl font-black mb-1">{item.title}</h2>
                  <p className="font-sans text-[#1A1A1A]/80">{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="border border-[#1E2B7A]/25 bg-[#efedf2] rounded-xl p-6 md:p-8 text-center">
            <h3 className="text-[#1E2B7A] text-2xl md:text-3xl font-black uppercase tracking-wide mb-3">
              Start Your Seller Onboarding
            </h3>
            <p className="text-[#1A1A1A]/80 mb-6">
              Add your shop details and start selling across all categories.
            </p>

            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 brand-gradient-bg hover:brightness-110 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-wide transition-all"
              >
                Continue to Dashboard
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <div className="flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 brand-gradient-bg hover:brightness-110 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-wide transition-all"
                >
                  Create an Account on Marketplace
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 border border-[#1E2B7A]/35 text-[#1E2B7A] hover:bg-[#1E2B7A] hover:text-white px-8 py-3 rounded-xl font-bold uppercase tracking-wide transition-colors"
                >
                  I Already Have an Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
