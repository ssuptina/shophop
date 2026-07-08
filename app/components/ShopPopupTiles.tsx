'use client';

import { useState, useEffect } from 'react';
import { MapPin, Star, Clock, DollarSign, X, ExternalLink } from 'lucide-react';

interface Shop {
  id: string;
  name: string;
  category: string;
  area: string;
  distanceKm: number;
  bestPriceText: string;
  bestPriceValue: number;
  rating: number;
  image?: string;
  description: string;
  openingHours: string;
  contact: string;
}

interface ShopPopupTilesProps {
  shops: Shop[];
  onShopSelect?: (shop: Shop) => void;
}

export default function ShopPopupTiles({ shops, onShopSelect }: ShopPopupTilesProps) {
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleShopClick = (shop: Shop) => {
    setIsAnimating(true);
    setSelectedShop(shop);
    onShopSelect?.(shop);

    // Reset animation after a short delay
    setTimeout(() => setIsAnimating(false), 300);
  };

  const closePopup = () => {
    setSelectedShop(null);
  };

  // Close popup on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    if (selectedShop) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [selectedShop]);

  return (
    <>
      {/* Shop Grid with Sliding Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shops.map((shop, index) => (
          <div
            key={shop.id}
            className="group relative overflow-hidden bg-white border border-[#001F3F]/20 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
            style={{
              animationDelay: `${index * 100}ms`,
              animation: 'slideInUp 0.6s ease-out forwards'
            }}
            onClick={() => handleShopClick(shop)}
          >
            {/* Shop Image Placeholder */}
            <div className="relative h-48 bg-gradient-to-br from-[#001F3F]/10 to-[#B22222]/10 overflow-hidden">
              {shop.image ? (
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-6xl opacity-20">🏪</div>
                </div>
              )}

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-[#B22222] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {shop.category}
                </span>
              </div>

              {/* Rating */}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                <Star className="w-4 h-4 text-[#FFD700] fill-current" />
                <span className="text-sm font-bold text-[#001F3F]">{shop.rating}</span>
              </div>
            </div>

            {/* Shop Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#001F3F] mb-2 group-hover:text-[#B22222] transition-colors">
                {shop.name}
              </h3>

              <div className="flex items-center gap-2 text-[#001F3F]/70 mb-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{shop.area}</span>
                <span className="text-[#001F3F]/40">•</span>
                <span className="text-sm">{shop.distanceKm.toFixed(1)} km away</span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-[#32CD32] font-bold">
                  <DollarSign className="w-4 h-4" />
                  <span>{shop.bestPriceText}</span>
                </div>
                <div className="flex items-center gap-1 text-[#001F3F]/60">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{shop.openingHours}</span>
                </div>
              </div>

              <p className="text-[#1A1A1A]/75 text-sm leading-relaxed mb-4 line-clamp-2">
                {shop.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#001F3F]/60 uppercase tracking-wide font-medium">
                  Click to explore
                </span>
                <div className="w-8 h-8 bg-[#001F3F]/10 rounded-full flex items-center justify-center group-hover:bg-[#B22222] group-hover:text-white transition-all duration-300">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#B22222] to-[#FFD700] group-hover:w-full transition-all duration-500"></div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedShop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            className={`relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden transform transition-all duration-300 ${
              isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
            >
              <X className="w-5 h-5 text-[#001F3F]" />
            </button>

            {/* Shop Image */}
            <div className="relative h-64 bg-gradient-to-br from-[#001F3F]/10 to-[#B22222]/10">
              {selectedShop.image ? (
                <img
                  src={selectedShop.image}
                  alt={selectedShop.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-8xl opacity-20">🏪</div>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

              {/* Shop Name Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-3xl font-black text-white uppercase tracking-wide mb-2">
                  {selectedShop.name}
                </h2>
                <div className="flex items-center gap-4 text-white/90">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedShop.area}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#FFD700] fill-current" />
                    <span className="font-bold">{selectedShop.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Shop Details */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-[#001F3F] mb-3">Shop Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-[#B22222]" />
                      <span className="text-[#1A1A1A]/80">{selectedShop.distanceKm.toFixed(1)} km away</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#32CD32]" />
                      <span className="text-[#1A1A1A]/80">{selectedShop.openingHours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-[#FFD700]" />
                      <span className="text-[#1A1A1A]/80 font-bold">{selectedShop.bestPriceText}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#001F3F] mb-3">Contact Info</h3>
                  <p className="text-[#1A1A1A]/80">{selectedShop.contact}</p>
                </div>
              </div>

              <p className="text-[#1A1A1A]/75 leading-relaxed mb-6">
                {selectedShop.description}
              </p>

              <div className="flex gap-4">
                <button className="flex-1 bg-[#B22222] hover:bg-[#981d1d] text-white py-3 px-6 rounded-lg font-bold uppercase tracking-wide transition-colors flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </button>
                <button className="flex-1 border-2 border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white py-3 px-6 rounded-lg font-bold uppercase tracking-wide transition-colors flex items-center justify-center gap-2">
                  <ExternalLink className="w-5 h-5" />
                  Visit Website
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}