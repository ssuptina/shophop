'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Heart, LocateFixed, MapPin, MessageCircle, Navigation, SendHorizontal, ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import MapPane from './MapPane';
import {
  categoryCards,
  subCategoriesByCategory,
  fetchFeaturedRecommendations,
  smartSearchProducts,
  type CategorySlug,
  type SmartSearchProduct,
} from '../lib/discovery';
import { supabase } from '../lib/supabase';

interface SmartSearchViewProps {
  initialCategory?: string;
  initialSearchQuery?: string;
  initialRadius: number;
  initialLocation: string;
  initialLatitude: number;
  initialLongitude: number;
}

const DEFAULT_MAX_PRICE = 5000;

interface ChatMessage {
  role: 'bot' | 'user';
  text: string;
}

function isCategorySlug(value: string): value is CategorySlug {
  return value === 'thrifted' || value === 'casual' || value === 'traditional' || value === 'new';
}

function formatPriceNpr(price: number): string {
  return `NPR ${Math.round(price)}`;
}

function normalizePriceInput(raw: string): number {
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return 0;
  return Number.parseInt(digitsOnly, 10);
}

function estimateAiMatch(product: SmartSearchProduct, searchQuery: string): number {
  const queryTokens = searchQuery
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter((token) => token.length > 1);

  if (queryTokens.length === 0) {
    return 86;
  }

  const haystack = `${product.name} ${product.type} ${product.category} ${product.shop.name}`.toLowerCase();
  const matched = queryTokens.filter((token) => haystack.includes(token)).length;
  const ratio = matched / queryTokens.length;
  const distanceBoost = Math.max(0, 1 - product.distanceMeters / 6000);
  const score = Math.round((ratio * 0.75 + distanceBoost * 0.25) * 100);

  return Math.max(58, Math.min(99, score));
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function productHaystack(product: SmartSearchProduct): string {
  return normalizeText([
    product.name,
    product.type,
    product.category,
    product.description ?? '',
    product.shop.name,
  ].join(' '));
}

function matchesSelectedCategory(product: SmartSearchProduct, selectedCategory: CategorySlug | ''): boolean {
  if (!selectedCategory) return true;

  const text = productHaystack(product);

  if (selectedCategory === 'thrifted') {
    return product.type.toLowerCase() === 'thrift' || text.includes('thrift') || text.includes('vintage');
  }

  if (selectedCategory === 'casual') {
    return /casual|denim|jeans|shirt|tee|sneaker|runner|canvas|everyday/.test(text);
  }

  if (selectedCategory === 'traditional') {
    return /traditional|kurta|saree|daura|handloom|heritage|ethnic/.test(text);
  }

  if (selectedCategory === 'new') {
    return (product.condition ?? '').toLowerCase() === 'new' || /new|latest|drop|seasonal|limited|fresh/.test(text);
  }

  return true;
}

function matchesSelectedSubCategory(product: SmartSearchProduct, selectedSubCategory: string): boolean {
  if (!selectedSubCategory) return true;

  const token = normalizeText(selectedSubCategory);
  const text = productHaystack(product);
  return text.includes(token);
}

export default function SmartSearchView({
  initialCategory,
  initialSearchQuery,
  initialRadius,
  initialLocation,
  initialLatitude,
  initialLongitude,
}: SmartSearchViewProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery ?? '');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(DEFAULT_MAX_PRICE);
  const [radiusKm, setRadiusKm] = useState(initialRadius);
  const [locationLabel, setLocationLabel] = useState(initialLocation);
  const [userLatitude, setUserLatitude] = useState(initialLatitude);
  const [userLongitude, setUserLongitude] = useState(initialLongitude);

  const [exactResults, setExactResults] = useState<SmartSearchProduct[]>([]);
  const [recommendedResults, setRecommendedResults] = useState<SmartSearchProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showHoppy, setShowHoppy] = useState(false);
  const [hoppyInput, setHoppyInput] = useState('');
  const [isHoppyLoading, setIsHoppyLoading] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: 'bot',
      text: 'Hi, I am Hoppy Hop. I help you jump from one shop to another with smart recommendations. Tell me what you want to shop for.',
    },
  ]);

  const initialCategorySlug: CategorySlug | '' =
    typeof initialCategory === 'string' && isCategorySlug(initialCategory.toLowerCase())
      ? initialCategory.toLowerCase()
      : '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | ''>(initialCategorySlug);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');

  const subCategoryOptions = selectedCategory ? subCategoriesByCategory[selectedCategory] : [];
  const effectiveMaxPrice = maxPrice;

  const filteredExactResults = useMemo(
    () =>
      exactResults.filter(
        (product) =>
          product.price >= minPrice &&
          product.price <= effectiveMaxPrice &&
          matchesSelectedCategory(product, selectedCategory) &&
          matchesSelectedSubCategory(product, selectedSubCategory)
      ),
    [effectiveMaxPrice, exactResults, minPrice, selectedCategory, selectedSubCategory]
  );

  const hasAnyResults = filteredExactResults.length > 0;

  useEffect(() => {
    let isCancelled = false;

    const runSmartSearch = async () => {
      setIsLoading(true);
      setErrorText(null);

      try {
        const effectiveSearchQuery = selectedSubCategory || searchQuery;

        const products = await smartSearchProducts({
          searchQuery: effectiveSearchQuery,
          maxPrice: effectiveMaxPrice,
          radiusKm,
          userLatitude,
          userLongitude,
        });

        if (isCancelled) return;

        setExactResults(products);
      } catch (error) {
        if (isCancelled) return;
        setErrorText(error instanceof Error ? error.message : 'Failed to search shops');
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    runSmartSearch();

    return () => {
      isCancelled = true;
    };
  }, [effectiveMaxPrice, radiusKm, searchQuery, selectedSubCategory, userLatitude, userLongitude]);

  const handleAskHoppy = async () => {
    const prompt = hoppyInput.trim();
    if (!prompt) {
      return;
    }

    setChatMessages((previous) => [...previous, { role: 'user', text: prompt }]);
    setIsHoppyLoading(true);

    try {
      const picks = await fetchFeaturedRecommendations({
        searchQuery: prompt,
        maxPrice: effectiveMaxPrice,
        categoryHint: selectedCategory || initialCategory,
      });

      setRecommendedResults(picks);

      if (picks.length === 0) {
        setChatMessages((previous) => [
          ...previous,
          { role: 'bot', text: 'I could not find matching picks yet. Try a broader style or increase your budget.' },
        ]);
      } else {
        setChatMessages((previous) => [
          ...previous,
          { role: 'bot', text: `Great choice. I found ${picks.length} recommendation${picks.length > 1 ? 's' : ''} below.` },
        ]);
      }
    } catch {
      setChatMessages((previous) => [
        ...previous,
        { role: 'bot', text: 'I am having trouble fetching recommendations right now. Please try again in a moment.' },
      ]);
    } finally {
      setHoppyInput('');
      setIsHoppyLoading(false);
    }
  };

  const ensureSignedInUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setActionFeedback('Please sign in first to use wishlist or cart.');
      router.push('/login');
      return null;
    }

    return user;
  };

  const addToWishlist = async (productId: string) => {
    const user = await ensureSignedInUser();
    if (!user) return;

    const { error } = await supabase
      .from('user_favorites')
      .upsert({ user_id: user.id, product_id: productId }, { onConflict: 'user_id,product_id' });

    if (error) {
      setActionFeedback('Could not save to wishlist. Please try again.');
      return;
    }

    setActionFeedback('Added to wishlist for future shopping.');
  };

  const addToCart = async (productId: string) => {
    const user = await ensureSignedInUser();
    if (!user) return;

    const { error } = await supabase
      .from('user_cart_items')
      .upsert({ user_id: user.id, product_id: productId, intent: 'buy', quantity: 1 }, { onConflict: 'user_id,product_id' });

    if (error) {
      setActionFeedback('Could not add to marketplace cart. Please try again.');
      return;
    }

    setActionFeedback('Added to cart. Set buy/resell/promote in Marketplace Cart.');
  };

  const mapShops = useMemo(
    () =>
      Array.from(new Map(filteredExactResults.map((product) => [product.shop.id, product.shop])).values()).map((shop) => ({
        id: shop.id,
        name: shop.name,
        lat: shop.latitude,
        lng: shop.longitude,
      })),
    [filteredExactResults]
  );

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        setUserLatitude(lat);
        setUserLongitude(lng);
        setLocationLabel(`Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
      },
      () => {
        setLocationLabel(initialLocation);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <>
      <section className="border border-[#001F3F]/25 bg-[#FDFBF7] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[#001F3F] text-4xl uppercase tracking-[0.08em] font-black">Search Shops</h1>
          <button
            type="button"
            onClick={() => setShowHoppy((previous) => !previous)}
            className="inline-flex items-center gap-2 border border-[#001F3F]/25 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#001F3F] hover:bg-[#f3efe6] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#B22222]" />
            {showHoppy ? 'Hide Hoppy Hop' : 'Ask Hoppy Hop'}
          </button>
        </div>
        <p className="mt-3 font-sans text-sm text-[#1A1A1A]/75">
          Browse sample shops in <span className="font-semibold text-[#001F3F]">{locationLabel}</span>. Use category, sub-category,
          price, and radius filters to explore the marketplace.
        </p>

        <form
          className="mt-5"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="flex flex-col gap-2">
            <label className="block text-xs uppercase tracking-[0.14em] text-[#001F3F]/70 font-sans">Locate</label>
            <button
              type="button"
              onClick={handleLocateMe}
              className="h-11 border border-[#001F3F]/30 text-[#001F3F] font-sans text-sm hover:bg-[#f3efe6] transition-colors flex items-center justify-center gap-2"
            >
              <LocateFixed className="w-4 h-4" />
              Locate Me
            </button>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#001F3F]/70 font-sans mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(event) => {
                const value = event.target.value as CategorySlug | '';
                setSelectedCategory(value);
                setSelectedSubCategory('');
                if (value) {
                  setSearchQuery('');
                }
              }}
              className="h-11 w-full border border-[#001F3F]/25 bg-white px-3 font-sans outline-none"
            >
              <option value="">All Categories</option>
              {categoryCards.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#001F3F]/70 font-sans mb-2">
              Sub-Category
            </label>
            <select
              value={selectedSubCategory}
              disabled={!selectedCategory}
              onChange={(event) => {
                const value = event.target.value;
                setSelectedSubCategory(value);
                if (value) {
                  setSearchQuery(value);
                }
              }}
              className="h-11 w-full border border-[#001F3F]/25 bg-white px-3 font-sans outline-none disabled:cursor-not-allowed disabled:bg-[#f1f1f1] disabled:text-[#1A1A1A]/45"
            >
              <option value="">
                {selectedCategory ? 'All Sub-Categories' : 'Select a category first'}
              </option>
              {subCategoryOptions.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#001F3F]/70 font-sans mb-2">
              Price Range (NPR)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                step={100}
                value={minPrice === 0 ? '' : minPrice}
                onChange={(event) => {
                  const raw = event.target.value;
                  const value = raw === '' ? 0 : Math.max(0, normalizePriceInput(raw));
                  setMinPrice(value);
                  setMaxPrice((prev) => Math.max(prev, value));
                }}
                onBlur={(event) => {
                  const raw = event.target.value;
                  const value = raw === '' ? 0 : Math.max(0, normalizePriceInput(raw));
                  setMinPrice(value);
                }}
                className="h-11 w-full border border-[#001F3F]/25 bg-white px-3 font-sans outline-none"
                placeholder="Min"
              />
              <input
                type="number"
                min={0}
                step={100}
                value={maxPrice}
                onChange={(event) => {
                  const value = Math.max(0, normalizePriceInput(event.target.value));
                  setMaxPrice(value);
                }}
                onBlur={(event) => {
                  const value = Math.max(0, normalizePriceInput(event.target.value));
                  setMaxPrice(value);
                }}
                className="h-11 w-full border border-[#001F3F]/25 bg-white px-3 font-sans outline-none"
                placeholder="Max"
              />
            </div>
          </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs uppercase tracking-[0.14em] text-[#001F3F]/70 font-sans mb-2">
              Radius: {radiusKm.toFixed(1)} km
            </label>
            <input
              type="range"
              min={0.5}
              max={50}
              step={0.5}
              value={radiusKm}
              onChange={(event) => setRadiusKm(Number(event.target.value))}
              className="w-full accent-[#001F3F]"
            />
          </div>

          <div className="mt-4">
            <p className="text-xs font-sans text-[#1A1A1A]/70">Results update automatically as you change filters.</p>
          </div>
        </form>

        <div className="mt-5 flex justify-start">
          <Link
            href="/sell-with-us"
            className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] border border-[#001F3F]/30 text-[#001F3F] hover:bg-[#f3efe6] transition-colors"
          >
            Want to sell, buy, or promote? Go to Marketplace
          </Link>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-1 xl:grid-cols-5 gap-5">
        <div className="xl:col-span-2">
          <MapPane radius={radiusKm} shops={mapShops} />
        </div>

        <div className="xl:col-span-3 border border-[#001F3F]/25 bg-[#FDFBF7] p-4 min-h-140">
          <h2 className="text-[#001F3F] text-3xl uppercase tracking-[0.08em] font-black">Results</h2>

          {actionFeedback && (
            <p className="mt-3 border border-[#001F3F]/20 bg-white px-3 py-2 text-sm font-sans text-[#001F3F]">{actionFeedback}</p>
          )}

          {isLoading && (
            <p className="mt-4 border border-[#001F3F]/20 bg-white p-4 font-sans text-[#1A1A1A]/75">Searching...</p>
          )}

          {errorText && (
            <p className="mt-4 border border-[#B22222]/30 bg-[#fff6f6] p-4 font-sans text-[#B22222]">{errorText}</p>
          )}

          {!isLoading && !errorText && filteredExactResults.length === 0 && (
            <div className="mt-4 border border-[#001F3F]/20 bg-white p-4 font-sans text-[#1A1A1A]/75">
              <p className="font-semibold text-[#001F3F]">No results found for this radius and price range.</p>
              <p className="mt-1">Try adjusting category, sub-category, radius, or price range.</p>
            </div>
          )}

          {!isLoading && !errorText && !hasAnyResults && (
            <div className="mt-4 border border-[#001F3F]/20 bg-white p-5">
              <h3 className="text-[#001F3F] text-xl font-bold">Marketplace is ready for your first listings.</h3>
              <p className="mt-2 font-sans text-[#1A1A1A]/75">
                No products are available yet in this filter. Try another category, increase radius, or start selling.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/sell-with-us"
                  className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white bg-[#001F3F] hover:bg-[#152f57] transition-colors"
                >
                  Become a Seller
                </Link>
                <Link
                  href="/map?category=casual"
                  className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] border border-[#001F3F]/30 text-[#001F3F] hover:bg-[#f3efe6] transition-colors"
                >
                  Browse Categories
                </Link>
              </div>
            </div>
          )}

          <div className="mt-4 space-y-3">
            {filteredExactResults.map((product) => (
              <article key={product.id} className="border border-[#001F3F]/20 bg-white p-4 heritage-panel">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[#001F3F] text-2xl font-bold leading-tight">{product.name}</h3>
                    <p className="mt-1 text-sm font-sans text-[#1A1A1A]/70">{product.shop.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-sans uppercase tracking-[0.14em] px-2 py-1 border border-[#001F3F]/30 text-[#001F3F]">
                      {product.category}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] px-2 py-1 border border-[#B22222]/30 text-[#B22222] bg-[#fff6f6]">
                      Match {estimateAiMatch(product, searchQuery)}%
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm font-sans">
                  <p className="text-[#001F3F]">Price: {formatPriceNpr(product.price)}</p>
                  <p className="text-[#001F3F]">Distance: {(product.distanceMeters / 1000).toFixed(2)} km</p>
                  <p className="text-[#B22222] font-semibold">Type: {product.type}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#001F3F]/70 text-sm font-sans">
                    <MapPin className="w-4 h-4" />
                    {product.shop.address}
                  </div>
                  <Link
                    href={`https://www.google.com/maps/dir/?api=1&destination=${product.shop.latitude},${product.shop.longitude}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#001F3F] hover:text-[#B22222] transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Directions
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void addToWishlist(product.id)}
                    className="inline-flex items-center gap-2 border border-[#001F3F]/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#001F3F] hover:bg-[#f3efe6] transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    Wishlist
                  </button>
                  <button
                    type="button"
                    onClick={() => void addToCart(product.id)}
                    className="inline-flex items-center gap-2 border border-[#001F3F]/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#001F3F] hover:bg-[#f3efe6] transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add To Cart
                  </button>
                </div>
              </article>
            ))}

          </div>

          {showHoppy && (
            <div className="mt-6 border border-[#001F3F]/25 bg-white p-4">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#B22222]" />
                <h3 className="text-[#001F3F] text-xl uppercase tracking-[0.08em] font-black">Hoppy Hop Chatbot</h3>
              </div>
              <p className="mt-1 text-sm font-sans text-[#1A1A1A]/70">
                Hoppy Hop helps you jump from one shop to another with style-based suggestions.
              </p>

              <div className="mt-4 h-48 overflow-y-auto border border-[#001F3F]/15 bg-[#FDFBF7] p-3 space-y-2">
                {chatMessages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`max-w-[90%] px-3 py-2 text-sm font-sans ${
                      message.role === 'user'
                        ? 'ml-auto bg-[#001F3F] text-white'
                        : 'mr-auto bg-white border border-[#001F3F]/20 text-[#1A1A1A]'
                    }`}
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  value={hoppyInput}
                  onChange={(event) => setHoppyInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !isHoppyLoading) {
                      event.preventDefault();
                      void handleAskHoppy();
                    }
                  }}
                  placeholder="Ask Hoppy Hop: casual denim under 3000"
                  className="h-11 flex-1 border border-[#001F3F]/25 bg-white px-3 font-sans outline-none"
                />
                <button
                  type="button"
                  onClick={() => void handleAskHoppy()}
                  disabled={isHoppyLoading || hoppyInput.trim().length === 0}
                  className="h-11 inline-flex items-center gap-2 px-4 border border-[#001F3F]/30 text-[#001F3F] font-sans text-sm hover:bg-[#f3efe6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <SendHorizontal className="w-4 h-4" />
                  {isHoppyLoading ? 'Finding...' : 'Ask'}
                </button>
              </div>

              {recommendedResults.length > 0 && (
                <div className="mt-4 space-y-3">
                  <h4 className="text-[#001F3F] text-sm font-bold uppercase tracking-[0.08em]">Hoppy Picks</h4>
                  {recommendedResults.map((product) => (
                    <article key={product.id} className="border border-[#001F3F]/20 bg-[#FDFBF7] p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h5 className="text-[#001F3F] text-lg font-bold leading-tight">{product.name}</h5>
                          <p className="mt-1 text-sm font-sans text-[#1A1A1A]/70">{product.shop.name}</p>
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] px-2 py-1 border border-[#001F3F]/30 text-[#001F3F]">
                          {product.category}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-sans text-[#001F3F]">Price: {formatPriceNpr(product.price)}</div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
