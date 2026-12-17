import React from 'react';
import { Star, CheckCircle2, Heart, MapPin } from 'lucide-react';

interface HighlightStory {
  id: string;
  initials: string;
  coupleName: string;
  location: string;
  eventType: string;
  culturalBadge: string;
  highlight: string;
  review: string;
}

const STORIES: HighlightStory[] = [
  {
    id: 't-1',
    initials: 'AM',
    coupleName: 'Anirban & Deboleena Mukherjee',
    location: 'Kolkata & London (UK)',
    eventType: 'Bengali Heritage Wedding',
    culturalBadge: '🪔 বাঙালি শুভ বিবাহ',
    highlight: 'Zero printing delays & effortless sharing with relatives abroad',
    review:
      'We skipped paper card printing deadlines and overseas courier costs to our family in the UK. Sharing one link on WhatsApp with 1-tap Google Maps and an NRI timezone guide made coordination stress-free.',
  },
  {
    id: 't-2',
    initials: 'VS',
    coupleName: 'Vikram & Pooja Sharma',
    location: 'Ranchi & Bengaluru',
    eventType: 'Shubh Vivah — North Indian Royal',
    culturalBadge: '🚩 पावन विवाह',
    highlight: 'Accurate headcounts saved our caterer from guessing plate counts',
    review:
      'Having guests confirm attendance and Veg/Satvik preferences directly via personalized links helped our banquet team lock final catering numbers early without chasing relatives over endless phone calls.',
  },
  {
    id: 't-3',
    initials: 'SR',
    coupleName: 'Sneha & Rahul Roy',
    location: 'Jamshedpur & Kolkata',
    eventType: 'Annaprashan (Mukhe Bhaat)',
    culturalBadge: '🥣 শুভ অন্নপ্রাশন',
    highlight: 'Direct UPI Shagun & Thali Pariksha game delighted every family group',
    review:
      'Outstation elders who could not travel still sent their blessings straight to our UPI with zero fees. Everyone loved guessing what baby Aarav would pick in the Thali Pariksha prediction card.',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      className="py-20 sm:py-24 px-4 sm:px-6 bg-[#24120C] text-[#F3E5AB] relative overflow-hidden"
      id="testimonials"
    >
      {/* Ambient background glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#8B181B]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs sm:text-sm font-serif font-bold text-[#F3E5AB] uppercase tracking-wider">
            <Heart className="w-4 h-4 text-[#E11D48] fill-current" />
            <span>Celebration Highlights</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#FFFDF9] leading-tight">
            Built for Modern Indian Families &amp; Planners
          </h2>

          <p className="text-sm sm:text-base font-serif text-[#D4AF37]/85 max-w-2xl mx-auto leading-relaxed">
            From Kolkata and Ranchi to Bengaluru and London — designed for families who value authentic cultural elegance without paper-card friction.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map((t) => (
            <div
              key={t.id}
              className="rounded-3xl p-6 sm:p-8 bg-[#1A0B07]/90 border border-[#D4AF37]/30 shadow-xl hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#F59E0B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-serif font-bold px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/30">
                    {t.culturalBadge}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base sm:text-lg text-[#FDFBF7] mb-3 leading-snug">
                  "{t.highlight}"
                </h3>

                <p className="text-sm sm:text-base font-serif text-[#E2D2B8]/85 leading-relaxed italic mb-6">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#8B181B] to-[#5E0B0E] border-2 border-[#D4AF37] flex items-center justify-center font-serif font-bold text-sm text-[#F3E5AB] shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="font-serif font-bold text-sm text-[#FFFDF9] flex items-center gap-1.5">
                    <span>{t.coupleName}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-xs font-serif text-[#D4AF37]/80 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D4AF37]" />
                    <span>{t.location} • {t.eventType}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Platform Guarantees Callout */}
        <div className="mt-12 rounded-2xl p-6 sm:p-8 bg-[#160805]/95 border border-[#D4AF37]/40 text-center flex flex-col sm:flex-row items-center justify-around gap-6 shadow-inner">
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-black text-[#F3E5AB] block">24 Hours</span>
            <span className="text-sm font-serif text-[#E2D2B8]/80">Turnaround Ready for WhatsApp</span>
          </div>
          <div className="hidden sm:block w-px h-10 bg-[#D4AF37]/30" />
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-black text-[#F3E5AB] block">0% Fee</span>
            <span className="text-sm font-serif text-[#E2D2B8]/80">Direct UPI Shagun to Host Bank</span>
          </div>
          <div className="hidden sm:block w-px h-10 bg-[#D4AF37]/30" />
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-black text-[#F3E5AB] block">100%</span>
            <span className="text-sm font-serif text-[#E2D2B8]/80">Zero Paper Waste &amp; Instant Edits</span>
          </div>
        </div>
      </div>
    </section>
  );
};
