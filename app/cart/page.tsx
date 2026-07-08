'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ShoppingCart, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type MarketplaceIntent = 'buy' | 'resell' | 'promote';

interface CartRow {
  id: string;
  intent: MarketplaceIntent;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    category: { name: string } | null;
    shop: { name: string; address: string } | null;
  } | null;
}

export default function CartPage() {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [items, setItems] = useState<CartRow[]>([]);

  const fetchCart = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('user_cart_items')
      .select(
        `
        id,
        intent,
        quantity,
        products:product_id (
          id,
          name,
          price,
          categories:category_id (name),
          shops:shop_id (name, address)
        )
      `
      )
      .order('created_at', { ascending: false });

    if (error || !data) {
      setMessage('Could not load cart items right now.');
      setItems([]);
      setLoading(false);
      return;
    }

    const mapped: CartRow[] = data.map((row: any) => {
      const product = Array.isArray(row.products) ? row.products[0] : row.products;
      const category = product?.categories ? (Array.isArray(product.categories) ? product.categories[0] : product.categories) : null;
      const shop = product?.shops ? (Array.isArray(product.shops) ? product.shops[0] : product.shops) : null;

      return {
        id: row.id,
        intent: row.intent,
        quantity: row.quantity,
        product: product
          ? {
              id: product.id,
              name: product.name,
              price: Number(product.price),
              category,
              shop,
            }
          : null,
      };
    });

    setItems(mapped.filter((row) => row.product));
    setLoading(false);
  };

  useEffect(() => {
    void fetchCart();
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0), [items]);

  const updateIntent = async (id: string, intent: MarketplaceIntent) => {
    const { error } = await supabase.from('user_cart_items').update({ intent }).eq('id', id);
    if (error) {
      setMessage('Could not update action type.');
      return;
    }

    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, intent } : item)));
  };

  const removeItem = async (id: string) => {
    const { error } = await supabase.from('user_cart_items').delete().eq('id', id);
    if (error) {
      setMessage('Could not remove item.');
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="max-w-5xl mx-auto p-6">
        <div className="bg-slate-50 border-2 border-slate-300 shadow-inner rounded-sm p-6 md:p-8">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-blue-950 flex items-center gap-2">
            <ShoppingCart className="w-7 h-7" />
            Marketplace Cart
          </h1>
          <p className="mt-2 text-slate-600 font-sans">Save items now and decide whether to buy, resell, or promote later.</p>

          {message && <p className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2">{message}</p>}

          {loading ? (
            <p className="mt-6 text-slate-600">Loading cart...</p>
          ) : items.length === 0 ? (
            <div className="mt-6 border border-slate-300 bg-white p-5">
              <p className="text-slate-700">Your cart is empty. Add items from Search Shops to start building your marketplace plan.</p>
              <Link
                href="/map"
                className="inline-flex mt-4 bg-blue-950 text-slate-50 px-5 py-2 rounded-md uppercase tracking-wider text-xs font-bold items-center gap-2 hover:bg-blue-900 transition-colors"
              >
                Go to Search Shops
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {items.map((item) => (
                <article key={item.id} className="border border-slate-300 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-blue-950">{item.product?.name}</h2>
                      <p className="text-sm text-slate-700">{item.product?.shop?.name}</p>
                      <p className="text-xs text-slate-500">{item.product?.shop?.address}</p>
                    </div>
                    <p className="font-bold text-blue-950">NPR {Math.round(item.product?.price ?? 0)}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-600">Action</span>
                    <select
                      value={item.intent}
                      onChange={(event) => void updateIntent(item.id, event.target.value as MarketplaceIntent)}
                      className="h-9 border border-slate-300 bg-white px-2 text-sm"
                    >
                      <option value="buy">Buy</option>
                      <option value="resell">Resell</option>
                      <option value="promote">Promote</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => void removeItem(item.id)}
                      className="inline-flex items-center gap-1 h-9 px-3 border border-red-300 text-red-700 text-xs font-bold uppercase tracking-wide hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </article>
              ))}

              <div className="border border-slate-300 bg-white p-4 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wide text-slate-700">Estimated Total</span>
                <span className="text-lg font-black text-blue-950">NPR {Math.round(total)}</span>
              </div>
            </div>
          )}

          <Link
            href="/dashboard"
            className="inline-flex mt-6 bg-blue-950 text-slate-50 px-5 py-2 rounded-md uppercase tracking-wider text-xs font-bold items-center gap-2 hover:bg-blue-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
