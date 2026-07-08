import Link from 'next/link';
import { MapPin, Search, Sparkles, Star, ChevronRight } from 'lucide-react';

const reasons = [
  {
    icon: MapPin,
    title: 'Precise Location',
    description: 'Find shops within an exact km radius of your selected area.',
  },
  {
    icon: Search,
    title: 'Smart Filtering',
    description: 'Filter by price, category, and shop type instantly.',
  },
  {
    icon: Sparkles,
    title: 'Curated Experience',
    description: 'Discover hidden gems and trending collections near you.',
  },
  {
    icon: Star,
    title: 'Local Focus',
    description: 'Support neighborhood stores and unique fashion finds.',
  },
];

export default function WhyChooseShopHopPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F3]">
      <section className="brand-gradient-bg text-white">
        <div className="max-w-350 mx-auto px-5 py-20 text-center">
          <h1 className="text-4xl md:text-6xl uppercase tracking-[0.12em] font-black mb-5">
            Why Choose Shop Hop
          </h1>
          <p className="text-white/80 max-w-3xl mx-auto text-lg">
            A focused discovery experience to help you find the right clothing shops by location, style, and budget.
          </p>
        </div>
      </section>

      <section className="max-w-350 mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="text-center border border-[#1E2B7A]/20 bg-linear-to-br from-[#F7F6F3] to-[#ece9f2] rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#D74A57] rounded-full flex items-center justify-center mx-auto mb-4">
                <reason.icon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-[#1E2B7A] text-2xl font-black mb-2">{reason.title}</h2>
              <p className="font-sans text-[#1A1A1A]/80">{reason.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 brand-gradient-bg hover:brightness-110 text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wide transition-all"
          >
            Explore Shops
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
