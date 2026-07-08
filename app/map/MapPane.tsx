'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

interface MapPaneShop {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface MapPaneProps {
  radius: number;
  shops: MapPaneShop[];
}

const center = { lat: 27.7172, lng: 85.3240 };
const MAX_RADIUS_KM = 50;

function projectToPane(lat: number, lng: number) {
  const x = ((lng - 85.28) / (85.37 - 85.28)) * 100;
  const y = ((27.74 - lat) / (27.74 - 27.66)) * 100;

  return {
    x: Math.min(95, Math.max(5, x)),
    y: Math.min(95, Math.max(5, y)),
  };
}

export default function MapPane({ radius, shops }: MapPaneProps) {
  const radiusRatio = Math.min(1, Math.max(0, radius / MAX_RADIUS_KM));
  const paneRef = useRef<HTMLDivElement | null>(null);
  const [paneSize, setPaneSize] = useState({ width: 0, height: 0 });
  const centerPos = { x: 50, y: 50 };

  useEffect(() => {
    const node = paneRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setPaneSize({ width: rect.width, height: rect.height });
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const radiusDiameterPx = useMemo(() => {
    const minDimension = Math.min(paneSize.width, paneSize.height);
    if (minDimension <= 0) {
      return 120;
    }

    const maxDiameter = Math.max(120, minDimension - 22);
    const minDiameter = Math.min(90, maxDiameter * 0.4);
    return minDiameter + (maxDiameter - minDiameter) * radiusRatio;
  }, [paneSize.height, paneSize.width, radiusRatio]);

  return (
    <div ref={paneRef} className="h-full min-h-140 border border-[#001F3F]/25 bg-[#FDFBF7] p-3 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none heritage-map-texture"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,31,63,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,31,63,0.08)_1px,transparent_1px)] bg-size-[38px_38px]"></div>

      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#001F3F] bg-[#001F3F]/15 transition-all duration-300"
        style={{
          left: `${centerPos.x}%`,
          top: `${centerPos.y}%`,
          width: radiusDiameterPx,
          height: radiusDiameterPx,
        }}
      ></div>

      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#001F3F]"
        style={{ left: `${centerPos.x}%`, top: `${centerPos.y}%` }}
      ></div>

      {shops.map((shop) => {
        const pos = projectToPane(shop.lat, shop.lng);
        return (
          <div
            key={shop.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-[#B22222]"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            title={shop.name}
          >
            <MapPin className="w-5 h-5 fill-[#B22222]" />
          </div>
        );
      })}

      <div className="absolute left-3 bottom-3 text-xs font-sans text-[#001F3F]/80 bg-[#FDFBF7]/85 px-2 py-1 border border-[#001F3F]/20">
        Radius View: {radius.toFixed(1)} km
      </div>
    </div>
  );
}
