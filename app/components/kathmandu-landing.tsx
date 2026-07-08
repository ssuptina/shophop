'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, LocateFixed, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import ShopPopupTiles from './ShopPopupTiles';

type ShopCategory = 'THRIFT' | 'CASUAL' | 'TRADITIONAL' | 'NEW_ARRIVALS';
type PriceTier = 'LOW' | 'MID' | 'HIGH';

interface Shop {
  id: string;
  name: string;
  category: ShopCategory;
  area: string;
  distanceKm: number;
  bestPriceText: string;
  bestPriceValue: number;
  tier: PriceTier;
  x: number;
  y: number;
  rating: number;
  description: string;
  openingHours: string;
  contact: string;
  image?: string;
}

const shops: Shop[] = [
  {
    id: 'a',
    name: 'Sukhawati Store',
    category: 'THRIFT',
    area: 'Thamel',
    distanceKm: 2.1,
    bestPriceText: 'T-shirts from रू500',
    bestPriceValue: 500,
    tier: 'LOW',
    x: 42,
    y: 34,
    rating: 4.2,
    description: 'A hidden gem for vintage and second-hand clothing. Find unique pieces at unbeatable prices.',
    openingHours: '9 AM - 8 PM',
    contact: '+977-1-1234567',
  },
  {
    id: 'b',
    name: 'Asan Bazar Textiles',
    category: 'TRADITIONAL',
    area: 'Asan',
    distanceKm: 0.5,
    bestPriceText: 'Kurtas from रू1200',
    bestPriceValue: 1200,
    tier: 'MID',
    x: 52,
    y: 49,
    rating: 4.7,
    description: 'Authentic Nepali traditional wear and textiles. Perfect for cultural occasions and festivals.',
    openingHours: '8 AM - 7 PM',
    contact: '+977-1-2345678',
  },
  {
    id: 'c',
    name: 'New Road Modern Wear',
    category: 'CASUAL',
    area: 'New Road',
    distanceKm: 1.2,
    bestPriceText: 'Denims from रू2200',
    bestPriceValue: 2200,
    tier: 'HIGH',
    x: 56,
    y: 57,
    rating: 4.5,
    description: 'Contemporary casual wear for the modern Wonderland City lifestyle. Trendy and affordable.',
    openingHours: '10 AM - 9 PM',
    contact: '+977-1-3456789',
  },
  {
    id: 'd',
    name: 'Thamel Vintage Hub',
    category: 'THRIFT',
    area: 'Thamel',
    distanceKm: 1.8,
    bestPriceText: 'Jackets from रू1500',
    bestPriceValue: 1500,
    tier: 'MID',
    x: 38,
    y: 42,
    rating: 4.3,
    description: 'Curated vintage collection with international brands. A paradise for fashion enthusiasts.',
    openingHours: '11 AM - 8 PM',
    contact: '+977-1-4567890',
  },
  {
    id: 'e',
    name: 'Indra Chowk Heritage Loom',
    category: 'TRADITIONAL',
    area: 'Indra Chowk',
    distanceKm: 0.9,
    bestPriceText: 'Daura sets from रू2800',
    bestPriceValue: 2800,
    tier: 'HIGH',
    x: 50,
    y: 54,
    rating: 4.8,
    description: 'Handwoven traditional garments with intricate Nepali craftsmanship. Museum-quality pieces.',
    openingHours: '9 AM - 6 PM',
    contact: '+977-1-5678901',
  },
  {
    id: 'f',
    name: 'Durbar New Arrivals Studio',
    category: 'NEW_ARRIVALS',
    area: 'Durbar Marg',
    distanceKm: 2.6,
    bestPriceText: 'Drops from रू1800',
    bestPriceValue: 1800,
    tier: 'MID',
    x: 62,
    y: 37,
    rating: 4.4,
    description: 'Latest fashion drops and designer collaborations. Be the first to wear trending styles.',
    openingHours: '10 AM - 8 PM',
    contact: '+977-1-6789012',
  },
  {
    id: 'g',
    name: 'Lazimpat Fashion Boutique',
    category: 'CASUAL',
    area: 'Lazimpat',
    distanceKm: 3.2,
    bestPriceText: 'Blouses from रू1600',
    bestPriceValue: 1600,
    tier: 'MID',
    x: 45,
    y: 28,
    rating: 4.6,
    description: 'Elegant casual wear for the sophisticated Wonderland City crowd. Quality and style combined.',
    openingHours: '10 AM - 7 PM',
    contact: '+977-1-7890123',
  },
  {
    id: 'h',
    name: ' Boudha Artisan Collective',
    category: 'TRADITIONAL',
    area: 'Boudha',
    distanceKm: 4.1,
    bestPriceText: 'Shawls from रू2500',
    bestPriceValue: 2500,
    tier: 'HIGH',
    x: 35,
    y: 25,
    rating: 4.9,
    description: 'Artisan-made traditional pieces supporting local craftsmen. Unique, handcrafted items.',
    openingHours: '8 AM - 6 PM',
    contact: '+977-1-8901234',
  },
];

const categoryOptions = [
  { label: 'Thrifted', key: 'THRIFT' as ShopCategory },
  { label: 'Casual Wear', key: 'CASUAL' as ShopCategory },
  { label: 'Traditional Wear', key: 'TRADITIONAL' as ShopCategory },
  { label: 'New Arrivals', key: 'NEW_ARRIVALS' as ShopCategory },
];
  { label: 'New Arrivals', key: 'NEW_ARRIVALS' as ShopCategory },
];

export default function KathmanduLanding() {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [radiusKm, setRadiusKm] = useState(2.5);
  const [location, setLocation] = useState('Wonderland City');
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(5000);
  const [selectedCategories, setSelectedCategories] = useState<Record<ShopCategory, boolean>>({
    THRIFT: true,
    CASUAL: true,
    TRADITIONAL: true,
    NEW_ARRIVALS: true,
  });

  const visibleShops = useMemo(
    () =>
      shops.filter((shop) => {
        const inRadius = shop.distanceKm <= radiusKm;
        const inCategory = selectedCategories[shop.category];
        const inPrice = shop.bestPriceValue >= priceMin && shop.bestPriceValue <= priceMax;
        return inRadius && inCategory && inPrice;
      }),
    [priceMax, priceMin, radiusKm, selectedCategories]
  );

  const radiusPixels = Math.max(40, radiusKm * 58);

  const toggleCategory = (category: ShopCategory) => {
    setSelectedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <main className="max-w-350 mx-auto px-4 md:px-6 pt-6 pb-10">
      {/* Enhanced Header */}
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-[#B22222]/10 border border-[#B22222]/20 rounded-full px-4 py-2 mb-4">
          <Sparkles className="w-4 h-4 text-[#B22222]" />
          <span className="text-sm font-medium uppercase tracking-wide text-[#B22222]">Smart Discovery</span>
        </div>

        <h1 className="text-[#001F3F] text-4xl md:text-5xl uppercase tracking-widest font-black mb-4">
          Find Your Perfect Shop
        </h1>

        <p className="text-[#1A1A1A]/75 max-w-2xl mx-auto text-lg">
          Discover clothing shops in Wonderland City with precision. Filter by location, price, and style to find exactly what you're looking for.
        </p>
      </div>

      {/* Enhanced Search Filters */}
      <section className="border border-[#001F3F]/20 bg-linear-to-br from-[#FDFBF7] to-[#f9f6f0] shadow-xl p-6 md:p-8 rounded-2xl mb-8 animate-slide-in-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-3 relative">
            <label className="block text-sm font-bold uppercase tracking-[0.15em] text-[#001F3F]/80 mb-3">
              Shop Categories
            </label>
            <button
              type="button"
              onClick={() => setIsCategoryOpen((prev) => !prev)}
              className="w-full h-14 border-2 border-[#001F3F]/30 bg-white px-4 text-left flex items-center justify-between text-[#1A1A1A] rounded-lg hover:border-[#B22222] transition-colors"
            >
              <span className="font-medium">
                {categoryOptions.filter((c) => selectedCategories[c.key]).length} categories selected
              </span>
              <ChevronDown className={`w-5 h-5 text-[#001F3F] transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
            </button>

            {isCategoryOpen && (
              <div className="absolute z-20 mt-2 w-full border border-[#001F3F]/30 bg-white p-4 shadow-xl rounded-lg space-y-3 animate-bounce-in">
                {categoryOptions.map((option) => (
                  <label key={option.key} className="flex items-center gap-3 text-sm font-medium text-[#1A1A1A] cursor-pointer hover:text-[#B22222] transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedCategories[option.key]}
                      onChange={() => toggleCategory(option.key)}
                      className="accent-[#B22222] w-4 h-4"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <label className="block text-sm font-bold uppercase tracking-[0.15em] text-[#001F3F]/80 mb-3">
              Location & Radius
            </label>
            <div className="border-2 border-[#001F3F]/30 bg-white p-4 rounded-lg">
              <div className="flex items-center gap-3 text-sm text-[#001F3F] font-medium mb-3 flex-wrap">
                <LocateFixed className="w-5 h-5 text-[#B22222]" />
                Search within <span className="font-bold text-[#B22222]">{radiusKm.toFixed(1)} km</span> of
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Wonderland City"
                  className="ml-2 flex-1 min-w-48 border-b-2 border-[#001F3F]/20 outline-none bg-transparent focus:border-[#B22222] transition-colors"
                />
              </div>
              <input
                type="range"
                min={0.5}
                max={5}
                step={0.1}
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="w-full accent-[#B22222] h-2"
              />
              <div className="flex justify-between text-xs text-[#001F3F]/60 mt-1">
                <span>0.5 km</span>
                <span>5 km</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-sm font-bold uppercase tracking-[0.15em] text-[#001F3F]/80 mb-3">
              Price Range (रू)
            </label>
            <div className="h-14 border-2 border-[#001F3F]/30 bg-white px-4 flex items-center gap-3 rounded-lg">
              <SlidersHorizontal className="w-5 h-5 text-[#B22222]" />
              <input
                type="number"
                value={priceMin}
                min={0}
                onChange={(e) => setPriceMin(Number(e.target.value || 0))}
                placeholder="Min"
                className="w-24 font-medium outline-none text-center"
              />
              <span className="text-[#001F3F]/60 font-bold">-</span>
              <input
                type="number"
                value={priceMax}
                min={0}
                onChange={(e) => setPriceMax(Number(e.target.value || 0))}
                placeholder="Max"
                className="w-24 font-medium outline-none text-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button className="h-14 px-8 bg-linear-to-r from-[#B22222] to-[#981d1d] text-white uppercase tracking-[0.14em] text-sm font-bold hover:from-[#981d1d] hover:to-[#B22222] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3 rounded-lg">
            <Search className="w-5 h-5" />
            Discover Shops
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Map and Results Section */}
      <section className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Enhanced Map */}
        <div className="xl:col-span-2 border border-[#001F3F]/25 bg-linear-to-br from-[#FDFBF7] to-[#f9f6f0] p-4 h-160 relative overflow-hidden rounded-2xl shadow-lg animate-slide-in-right">
          <div className="absolute inset-0 pointer-events-none heritage-map-texture"></div>

          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_10%_20%,rgba(0,31,63,0.08),transparent_28%),radial-gradient(circle_at_80%_72%,rgba(0,31,63,0.1),transparent_36%)]"></div>

          <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(0,31,63,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,31,63,0.09)_1px,transparent_1px)] bg-size-[42px_42px]"></div>

          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div
              className="rounded-full border-3 border-[#B22222] bg-[#B22222]/20 transition-all duration-500 animate-pulse-slow"
              style={{ width: radiusPixels * 2, height: radiusPixels * 2 }}
            ></div>
          </div>

          <div className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#B22222] shadow-lg animate-pulse"></div>

          {visibleShops.map((shop) => {
            const isTraditional = shop.category === 'TRADITIONAL';

            return (
              <button
                key={shop.id}
                className="absolute z-30 -translate-x-1/2 -translate-y-1/2 group animate-bounce-in"
                style={{ left: `${shop.x}%`, top: `${shop.y}%` }}
                title={`${shop.name} - ${shop.distanceKm.toFixed(1)} km away`}
              >
                <span className={`block w-4 h-4 rounded-full border-3 border-white shadow-xl transition-all duration-300 group-hover:scale-125 ${isTraditional ? 'bg-[#B22222]' : 'bg-[#001F3F]'}`}></span>
                <span className={`block h-3 w-0.5 mx-auto mt-1 transition-all duration-300 group-hover:scale-125 ${isTraditional ? 'bg-[#B22222]' : 'bg-[#001F3F]'}`}></span>
              </button>
            );
          })}

          <div className="absolute bottom-4 left-4 z-40 text-sm font-bold text-[#001F3F] bg-white/90 backdrop-blur-sm px-3 py-2 border border-[#001F3F]/20 rounded-lg shadow-lg">
            📍 Wonderland City
          </div>

          <div className="absolute top-4 right-4 z-40 bg-[#B22222] text-white px-3 py-2 rounded-lg shadow-lg">
            <div className="text-sm font-bold">{visibleShops.length} shops found</div>
          </div>
        </div>

        {/* Shop Results with Popup Tiles */}
        <div className="xl:col-span-3">
          <div className="mb-6">
            <h2 className="text-[#001F3F] text-3xl md:text-4xl tracking-[0.08em] uppercase font-black mb-2">
              Shop Results
            </h2>
            <p className="text-[#1A1A1A]/75">
              Click on any shop to see detailed information and get directions
            </p>
          </div>

          {visibleShops.length === 0 ? (
            <div className="border-2 border-dashed border-[#001F3F]/20 bg-[#FDFBF7] p-8 rounded-2xl text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-[#001F3F] mb-2">No shops found</h3>
              <p className="text-[#1A1A1A]/75 mb-4">
                Try expanding your search radius or adjusting your filters
              </p>
              <button
                onClick={() => {
                  setRadiusKm(5);
                  setPriceMax(10000);
                }}
                className="bg-[#001F3F] text-white px-6 py-2 rounded-lg hover:bg-[#B22222] transition-colors"
              >
                Expand Search
              </button>
            </div>
          ) : (
            <ShopPopupTiles shops={visibleShops} />
          )}
        </div>
      </section>
    </main>
  );
}
