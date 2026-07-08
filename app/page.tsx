import Image from 'next/image';
import CategoryDrillDown from './components/CategoryDrillDown';
import TypewriterText from './components/TypewriterText';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Radius Explorer Hero Section */}
      <section className="relative min-h-screen overflow-hidden text-[#f3f4f8]">
        {/* Layer 1: Hero image */}
        <Image
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070"
          alt="Curated clothing rack"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Layer 2: Readability overlay */}
        <div
          className="absolute inset-0 brand-gradient-overlay"
          aria-hidden="true"
        ></div>

        {/* Layer 3: Content */}
        <div className="relative z-10 min-h-screen flex items-center">
          <div className="max-w-350 mx-auto w-full px-5 py-16 md:py-20 text-center">
            <h1 className="font-sans text-4xl md:text-6xl xl:text-7xl font-extrabold uppercase leading-[1.04] tracking-[0.03em] whitespace-pre-line text-white mb-8">
              {'FIND CLOTHING SHOPS\nNEAR YOU'}
            </h1>

            <p className="font-sans text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-[#e9e9eb] mb-10">
              <TypewriterText text="Find nearby clothing shops in your chosen area and radius." speedMs={26} />
            </p>
          </div>
        </div>
      </section>

      <CategoryDrillDown />

    </main>
  );
}
