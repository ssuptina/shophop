import Link from 'next/link';

const faqItems = [
  {
    question: 'How does Shop Hop find shops near my locality?',
    answer:
      'We match your selected locality and search radius to nearby stores, then show shops that fall within that distance in kilometers.',
  },
  {
    question: 'Can I search by city and then limit results by km range?',
    answer:
      'Yes. Enter your city or area, choose your preferred radius, and Shop Hop returns clothing shops inside that exact range.',
  },
  {
    question: 'Can I filter by clothing type and budget?',
    answer:
      'Yes. You can refine results by category, style, and price so you quickly find shops that fit your needs.',
  },
  {
    question: 'Are local and small shops included in results?',
    answer:
      'Absolutely. Shop Hop is built to highlight local boutiques, hidden gems, and neighborhood clothing stores.',
  },
  {
    question: 'Do I need to create an account to start searching?',
    answer:
      'No. You can browse and discover shops immediately. An account is only needed for saving preferences and personalized features.',
  },
];

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F3]">
      <section className="bg-linear-to-br from-[#2E386F] via-[#3B4A88] to-[#2E386F] text-white">
        <div className="max-w-350 mx-auto px-5 py-20 text-center">
          <h1 className="text-4xl md:text-6xl uppercase tracking-widest font-black mb-5">FAQs</h1>
          <p className="text-white/80 max-w-3xl mx-auto text-lg">
            Find quick answers about searching clothing shops by city, locality, and distance radius.
          </p>
        </div>
      </section>

      <section className="max-w-350 mx-auto px-5 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {faqItems.map((item) => (
            <article
              key={item.question}
              className="border border-[#1E2B7A]/20 bg-linear-to-br from-[#F7F6F3] to-[#ece9f2] rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <h2 className="text-[#1E2B7A] text-2xl font-black mb-3">{item.question}</h2>
              <p className="font-sans text-[#1A1A1A]/80 leading-relaxed">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
