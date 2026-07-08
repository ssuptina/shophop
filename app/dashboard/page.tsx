'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Bookmark, MapPin } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [savedFinds, setSavedFinds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        const { data: favorites } = await supabase
          .from('user_favorites')
          .select(
            `
            id,
            products:product_id (
              id,
              name,
              price,
              shops:shop_id (name)
            )
          `
          )
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        setProfile(profile);
        if (favorites) {
          const mapped = favorites
            .map((item: any) => {
              const product = Array.isArray(item.products) ? item.products[0] : item.products;
              if (!product) return null;

              const shop = Array.isArray(product.shops) ? product.shops[0] : product.shops;

              return {
                favoriteId: item.id,
                productId: product.id,
                name: product.name,
                price: Number(product.price),
                shopName: shop?.name || 'Unknown Shop',
              };
            })
            .filter(Boolean);

          setSavedFinds(mapped);
        }
        setShowWelcomePopup(true);

        // Auto-hide welcome popup after a short delay.
        setTimeout(() => setShowWelcomePopup(false), 3000);
      }

      setLoading(false);
    };

    getUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex items-center justify-center">
        <div className="text-[#002147] text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#002147] mb-4">Access Denied</h1>
          <p className="text-[#1A1A1A]/70 mb-4">Please sign in to access your dashboard.</p>
          <Link
            href="/login"
            className="bg-[#A50000] text-white px-6 py-3 uppercase tracking-widest font-bold hover:bg-[#8a0000] transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const handleRemoveFavorite = async (favoriteId: string) => {
    const { error } = await supabase.from('user_favorites').delete().eq('id', favoriteId);
    if (error) {
      return;
    }

    setSavedFinds((prev) => prev.filter((item) => item.favoriteId !== favoriteId));
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A1A1A]">
      {showWelcomePopup && (
        <div className="fixed top-26 right-6 z-40 border border-[#002147]/25 bg-[#fdfbf6] px-5 py-3 shadow-lg">
          <p className="text-[#002147] font-bold uppercase tracking-wider text-sm">Welcome back</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-6">
        <div className="mt-5 bg-[#fdfbf6] p-4 border border-[#002147]/25 shadow-inner">
          <h3 className="text-sm font-black text-[#002147] uppercase tracking-wider mb-3">Browse Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Link
              href="/map?category=thrifted"
              className="text-center bg-white border border-[#002147]/20 text-[#002147] py-2 px-3 text-xs md:text-sm font-bold uppercase tracking-wide hover:bg-[#002147] hover:text-white transition-colors"
            >
              Thrifted
            </Link>
            <Link
              href="/map?category=casual"
              className="text-center bg-white border border-[#002147]/20 text-[#002147] py-2 px-3 text-xs md:text-sm font-bold uppercase tracking-wide hover:bg-[#002147] hover:text-white transition-colors"
            >
              Casual
            </Link>
            <Link
              href="/map?category=traditional"
              className="text-center bg-white border border-[#002147]/20 text-[#002147] py-2 px-3 text-xs md:text-sm font-bold uppercase tracking-wide hover:bg-[#002147] hover:text-white transition-colors"
            >
              Traditional
            </Link>
            <Link
              href="/map?category=new"
              className="text-center bg-white border border-[#002147]/20 text-[#002147] py-2 px-3 text-xs md:text-sm font-bold uppercase tracking-wide hover:bg-[#002147] hover:text-white transition-colors"
            >
              New
            </Link>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Saved Finds - Spans 2 columns */}
          <div className="md:col-span-2 bg-[#fdfbf6] p-6 border border-[#002147]/25 shadow-inner">
            <h3 className="text-2xl font-black text-[#002147] border-b border-[#A50000]/30 pb-3 mb-6 uppercase tracking-wider flex items-center gap-2">
              <Bookmark className="w-6 h-6" />
              Saved Finds
            </h3>
            {savedFinds.length === 0 ? (
              <div className="p-4 bg-white border border-[#002147]/15">
                <p className="text-[#1A1A1A]/75 font-sans">No wishlisted items yet. Add items from Search Shops to keep them here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedFinds.map((item) => (
                  <div key={item.favoriteId} className="flex items-center gap-4 p-4 bg-white border border-[#002147]/15">
                    <div className="w-16 h-16 bg-[#ece5d8] flex items-center justify-center text-[#002147]/65 font-sans text-xs">
                      SAVED
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#002147]">{item.name}</h4>
                      <p className="text-[#1A1A1A]/75 font-sans">NPR {Math.round(item.price)}</p>
                      <p className="text-[#1A1A1A]/60 font-sans text-xs mt-0.5">{item.shopName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleRemoveFavorite(item.favoriteId)}
                      className="bg-[#A50000] text-white px-4 py-2 uppercase tracking-widest text-xs font-bold hover:bg-[#8a0000] transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Side Column */}
          <div className="space-y-6">
            {/* Recent Routes */}
            <div className="bg-[#fdfbf6] p-6 border border-[#002147]/25 shadow-inner">
              <h3 className="text-xl font-black text-[#002147] border-b border-[#A50000]/30 pb-3 mb-4 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Recent Routes
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white border border-[#002147]/15">
                  <MapPin className="w-4 h-4 text-[#A50000]" />
                  <span className="text-[#1A1A1A]/85 font-sans">Downtown Vintage District</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white border border-[#002147]/15">
                  <MapPin className="w-4 h-4 text-[#A50000]" />
                  <span className="text-[#1A1A1A]/85 font-sans">East Side Thrift Alley</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}