'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import { categoryCards } from '../lib/discovery';

const cardContent: Record<string, { topTitle: string; bottomTitle: string; description: string; imageUrl: string; imageAlt: string; imageObjectPosition?: string }> = {
  thrifted: {
    topTitle: 'THRIFTED ARCHIVE',
    bottomTitle: 'THRIFTED & PRE-LOVED GEMS',
    description: 'Unique finds that tell a story',
    imageUrl: '/Thrifted.png',
    imageAlt:
      'A close-up aesthetic shot of a vintage clothing rack in a Wonderland City thrift store with a worn brown leather jacket, oversized 90s retro windbreaker, and faded graphic tee in warm cinematic lighting.',
    imageObjectPosition: 'center',
  },
  casual: {
    topTitle: 'CASUAL APPAREL',
    bottomTitle: 'DAILY ESSENTIALS & COMFORT',
    description: 'Ready-to-wear staples for daily style',
    imageUrl: '/Casual.png',
    imageAlt:
      'A clean aesthetic flat-lay of modern Wonderland City streetwear with a neatly folded premium cotton hoodie and distressed denim jeans on a dark wooden table in soft natural sunlight.',
    imageObjectPosition: 'center',
  },
  traditional: {
    topTitle: 'TRADITIONAL WEAR',
    bottomTitle: 'CULTURAL HERITAGE & ETHNIC STYLING',
    description: 'Authentic traditional cuts and fabrics.',
    imageUrl: '/Traditional.png',
    imageAlt:
      'A rich macro close-up of authentic Nepalese traditional fabrics featuring colorful Palpali Dhaka patterns beside a gold-threaded crimson bridal sari border with premium studio lighting.',
    imageObjectPosition: 'center 18%',
  },
  new: {
    topTitle: 'NEW ARRIVALS',
    bottomTitle: 'LATEST TRENDS & MODERN EDITIONS',
    description: 'Fresh contemporary designs and new collections.',
    imageUrl: '/New Arrivals.png',
    imageAlt:
      'A pristine modern high-end Wonderland City boutique display with a freshly pressed tailored blazer and crisp brand-new button-down shirt on premium wooden hangers in soft diffused light.',
    imageObjectPosition: 'center 18%',
  },
};

export default function CategoryDrillDown() {
  const cards = useMemo(
    () =>
      categoryCards.map((card) => {
        const content = cardContent[card.slug];
        return {
          slug: card.slug,
          ...content,
        };
      }),
    []
  );

  return (
    <section
      className="max-w-350 mx-auto px-5 py-20 bg-[#F7F6F3]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 16% 14%, rgba(30,43,122,0.06), transparent 24%), radial-gradient(circle at 84% 22%, rgba(30,43,122,0.05), transparent 30%), linear-gradient(120deg, rgba(30,43,122,0.04) 0%, rgba(30,43,122,0) 55%), repeating-linear-gradient(22deg, rgba(30,43,122,0.045) 0, rgba(30,43,122,0.045) 1px, transparent 1px, transparent 26px)',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <Link
            key={card.slug}
            href={`/map?category=${card.slug}`}
            className="group h-full border border-[#1E2B7A]/22 bg-[#f3f1f6]/80 p-5 text-center transition-colors duration-300 hover:bg-[#f1eff5] flex flex-col rounded-2xl"
          >
            <h3 className="text-[#1E2B7A] text-lg md:text-xl font-sans font-semibold uppercase leading-snug tracking-[0.02em] min-h-14 flex items-center justify-center">
              {card.topTitle}
            </h3>

            <div className="my-5 flex items-center justify-center">
              <div className="relative w-full max-w-56 aspect-4/3 overflow-hidden border border-[#1E2B7A]/35 rounded-xl">
                <Image
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  fill
                  sizes="224px"
                  className="object-cover transition-transform duration-500 group-hover:scale-103"
                  style={{ objectPosition: card.imageObjectPosition ?? 'center' }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1E2B7A]/10 to-transparent pointer-events-none"></div>
              </div>
            </div>

            <h4 className="text-[#1E2B7A] text-sm md:text-base font-sans font-semibold uppercase leading-snug mb-2 min-h-12 flex items-center justify-center tracking-[0.02em]">
              {card.bottomTitle}
            </h4>

            <p className="text-[#374151] text-xs md:text-sm leading-relaxed font-sans min-h-10 mt-auto">{card.description}</p>
          </Link>
        ))}
      </div>

    </section>
  );
}
