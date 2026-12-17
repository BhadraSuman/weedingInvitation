import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  MapPin,
  Calendar,
  MessageCircle,
  Gamepad2,
  Share2,
  CheckCircle2,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock,
  Handshake,
  ChevronDown,
  Building2,
  Percent,
  Award,
  HelpCircle,
  Wand2,
  Menu,
  X
} from 'lucide-react';
import { PersonalizedLinkSandbox } from './PersonalizedLinkSandbox';
import { HostDashboardSpotlight } from './HostDashboardSpotlight';
import { TestimonialsSection } from './TestimonialsSection';
import { usePageMeta } from '../../utils/seo';

export const LandingPage: React.FC = () => {
  usePageMeta({
    title: 'UtsavPatra | Cultural Digital Wedding & Celebration Invitations',
    description:
      'Bespoke interactive digital invitations for Indian Weddings (Bengali Subho Bibaho, Bihari & Marwari Vivah, Punjabi & Mithila Heritage), Annaprashan (Mukhe Bhaat), and 1st Birthdays. Includes 1-tap Google Maps, WhatsApp RSVP, and Digital UPI Shagun. Ready in 24 hours.',
    canonicalPath: '/',
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const whatsappInquiryUrl = (packageTitle: string = "Celebration Invitation") => {
    const text = encodeURIComponent(
      `Hello! I am interested in creating a digital celebration invitation on UtsavPatra (${packageTitle}). Could you please share more details?`
    );
    return `https://wa.me/916203868358?text=${text}`;
  };

  const agencyInquiryUrl = () => {
    const text = encodeURIComponent(
      "Hello! I represent an Event Management / Wedding Planning Agency / Photography Studio and would like to partner with UtsavPatra by Uddipta Tech Solutions for white-label client digital invitations."
    );
    return `https://wa.me/916203868358?text=${text}`;
  };

  const faqItems = [
    {
      question: "How does the UtsavPatra ordering and delivery process work?",
      answer: "Share your event details, ceremony timings, photos, and Google Maps venue link directly on WhatsApp. We design your bespoke interactive invitation, send a live staging link for family review, and complete revisions within 2 hours. Your final link (utsavpatra.uddiptatech.com/your-event) is ready within 24 hours."
    },
    {
      question: "Can UtsavPatra be customized for different Indian traditions?",
      answer: "Yes! We craft culturally authentic invitations for Bengali, Bihari, Marwari, Mithila, and Punjabi celebrations, along with Annaprashan (Mukhe Bhaat) and 1st Birthday Galas — complete with bilingual native scripts and traditional motifs."
    },
    {
      question: "How does the Digital Shagun (Online UPI E-Lifafa) feature work?",
      answer: "Guests can send shagun directly to your bank account via UPI (Google Pay, PhonePe, Paytm, BHIM) with 0% platform commission, using auspicious +₹1 presets (₹501, ₹1,001, ₹2,101, ₹5,001) and instant QR codes."
    },
    {
      question: "How do guests RSVP and how do we track headcount?",
      answer: "Guests tap the RSVP button, confirm headcount, and submit meal preferences (Traditional vs. Satvik Veg). Updates go straight to your coordinator's WhatsApp and your Host Portal so catering stays accurate."
    },
    {
      question: "How does the Agency & Wedding Planner Partnership Program work?",
      answer: "We partner with wedding planners, event agencies, photography studios, and print card vendors across India. Partners get 25%+ wholesale margins, white-label delivery, 6-hour express turnaround, and a dedicated WhatsApp desk."
    },
    {
      question: "What if our ceremony timing or venue changes after sharing?",
      answer: "Unlike printed paper cards, digital invitations update live! Just message us on WhatsApp with the updated venue or muhurat time, and every guest immediately sees the latest details on the same link."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1810] font-sans selection:bg-[#8B181B] selection:text-[#F3E5AB]">

      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#D4AF37]/30">
        <div className="px-4 sm:px-8 py-3.5 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#8B181B] via-[#A82025] to-[#D4AF37] flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5 text-[#F3E5AB]" />
            </div>
            <div>
              <span className="font-serif font-extrabold text-xl sm:text-2xl text-[#8B181B] tracking-tight block leading-none">
                Utsav<span className="text-[#D4AF37]">Patra</span>
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#997819] font-serif font-bold block mt-0.5">
                উৎসবপত্র • Cultural Celebrations
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-base font-sans font-medium text-[#5C0C0F]">
            <a href="#personalization-engine" className="hover:text-[#8B181B] transition-colors">Customizer</a>
            <a href="#why-digital" className="hover:text-[#8B181B] transition-colors">Features</a>
            <a href="#pricing" className="hover:text-[#8B181B] transition-colors">Pricing</a>
            <a href="#host-portal" className="hover:text-[#8B181B] transition-colors">Host Portal</a>
            <a href="#faq" className="hover:text-[#8B181B] transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/tryout"
              className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-sm font-serif font-bold shadow-sm transition-all hover:scale-105 whitespace-nowrap shrink-0"
            >
              <Wand2 className="w-4 h-4 text-amber-200" />
              <span className="hidden sm:inline">Try It Free</span>
              <span className="sm:hidden">Try Free</span>
            </Link>

            <a
              href={whatsappInquiryUrl("General Inquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-semibold shadow-md transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-full border border-[#D4AF37]/40 text-[#8B181B] hover:bg-[#8B181B]/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden px-4 pb-4 pt-2 border-t border-[#D4AF37]/20 bg-[#FDFBF7] flex flex-wrap gap-2 text-sm font-serif font-semibold text-[#5C0C0F]">
            {[
              { href: '#personalization-engine', label: 'Guest Customizer' },
              { href: '#why-digital', label: 'Features' },
              { href: '#pricing', label: 'Pricing' },
              { href: '#host-portal', label: 'Host Portal' },
              { href: '#partners', label: 'Partners' },
              { href: '#faq', label: 'FAQ' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-full bg-white border border-[#D4AF37]/40 hover:border-[#8B181B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8B181B]/10 border border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-bold text-[#8B181B] uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Cultural Digital Celebration Invitations</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-serif font-extrabold text-[#8B181B] tracking-tight leading-[1.12] max-w-4xl mx-auto">
          Every Life Milestone <br className="hidden sm:inline" />
          <span className="text-[#997819] italic font-normal">Deserves a Sacred Digital E-Patra</span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-[#5C4B43] max-w-2xl mx-auto leading-relaxed font-serif">
          Bespoke interactive invitations for <strong>Weddings</strong>, <strong>Annaprashan</strong>, and <strong>1st Birthdays</strong> — with 1-tap Google Maps, WhatsApp RSVP, and direct UPI Shagun. Ready in 24 hours.
        </p>

        {/* Pan-India Geographic Trust Badge */}
        <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D4AF37]/50 shadow-sm text-xs sm:text-sm font-serif text-[#5C4B43]">
          <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span><strong className="text-[#8B181B]">Pan-India</strong> · Kolkata · Ranchi · Delhi · Mumbai · Bengaluru · NRI Worldwide</span>
        </div>

        {/* Hero Action Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/tryout"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#8B181B] via-[#A82025] to-[#8B181B] hover:opacity-95 text-[#F3E5AB] font-serif font-bold text-base shadow-xl transition-all hover:scale-105 ring-2 ring-[#D4AF37]/50 whitespace-nowrap shrink-0"
          >
            <Wand2 className="w-5 h-5 text-[#D4AF37]" />
            <span>Create Free Live Preview (60 Secs)</span>
            <ArrowRight className="w-5 h-5 text-[#D4AF37]" />
          </Link>

          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-[#D4AF37]/60 bg-white hover:bg-stone-50 text-[#2C1810] font-serif font-bold text-base shadow-sm transition-all whitespace-nowrap shrink-0"
          >
            <span>View Packages &amp; Pricing</span>
          </a>
        </div>
      </section>

      {/* 3. Bespoke Guest Personalization Sandbox */}
      <PersonalizedLinkSandbox />

      {/* 4. Why UtsavPatra Beats Paper Cards (Feature Grid) */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto" id="why-digital">
        <div className="text-center mb-14">
          <span className="text-xs sm:text-sm font-serif uppercase tracking-widest text-[#8B181B] font-bold">
            The Digital Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#2C1810] mt-2">
            Why Modern Families Prefer UtsavPatra
          </h2>
          <p className="text-base sm:text-lg text-[#5C4B43] font-serif max-w-xl mx-auto mt-3">
            Eliminate courier hassles for out-of-town guests and make event coordination effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">1-Tap Google Navigation</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              No lost relatives calling for directions. One tap opens turn-by-turn Google Maps straight to the banquet or mandap.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">1-Tap Calendar Reminder</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              Guests add every ceremony &amp; muhurat with alarm reminders directly into Google and Apple calendars.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">Instant WhatsApp RSVPs</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              Know exact headcounts in advance. Guests confirm attendance and meal choice straight to your coordinator's WhatsApp.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <Share2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">VIP Guest Link Generator</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              Generate tailored invitation links that greet honored elders and relatives personally by family name on arrival.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">Interactive Rituals &amp; Games</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              Delight guests with Shubhodrishti leaf reveals, 1926 broadsheet crosswords, and baby Thali Pariksha prediction games.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#8B181B]/10 flex items-center justify-center text-[#8B181B]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1810]">Eco-Friendly &amp; Live Edits</h3>
            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed font-serif">
              Save thousands on printing &amp; couriers, share in 1 second on WhatsApp, and update timings anytime without reprints.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Transparent Packages & Pricing */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-[#FAF6EE] border-y border-[#D4AF37]/30" id="pricing">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs sm:text-sm font-serif uppercase tracking-widest text-[#8B181B] font-bold">
              Transparent Investment
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#2C1810] mt-2">
              Celebration Packages
            </h2>
            <p className="text-base sm:text-lg text-[#5C4B43] font-serif max-w-lg mx-auto mt-3">
              Ready within 24 hours. Custom URL, unlimited WhatsApp shares, and zero hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Silver Tier */}
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs sm:text-sm font-serif font-bold text-[#997819] uppercase tracking-wider block">
                  Silver Package
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C1810] mt-1">
                  Milestone Celebrations
                </h3>
                <p className="text-sm sm:text-base text-stone-600 font-sans mt-1.5">
                  Ideal for Annaprashan, 1st Birthdays &amp; Griha Pravesh
                </p>

                <div className="my-5">
                  <span className="text-4xl font-serif font-extrabold text-[#8B181B]">₹999</span>
                  <span className="text-sm text-stone-500 font-serif ml-1.5">one-time</span>
                </div>

                <div className="mb-6 p-3.5 bg-amber-50/70 rounded-xl border border-amber-200/80 space-y-1.5 text-sm font-serif">
                  <div className="flex items-center gap-1.5 text-[#8B181B] font-bold">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                    <span>Turnaround: Ready in 24 Hours</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-700 text-xs sm:text-sm pt-0.5">
                    <span>⏳ 1 Year Active</span>
                    <span>✏️ 2 Edit Rounds</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base font-sans text-[#4A3B32]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Dedicated slug: utsavpatra.uddiptatech.com/your-name</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Interactive envelope animation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Traditional bhoj / party menu card</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>1-Tap Google Maps location embed</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>RSVP confirmation to WhatsApp</span>
                  </li>
                </ul>
              </div>

              <a
                href={whatsappInquiryUrl("Silver Package (₹999)")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full py-3.5 px-4 rounded-xl border-2 border-[#8B181B] text-[#8B181B] font-sans font-bold text-sm sm:text-base text-center hover:bg-[#8B181B] hover:text-white transition-colors whitespace-nowrap"
              >
                Book Silver Package
              </a>
            </div>

            {/* Gold Tier */}
            <div className="bg-white rounded-3xl p-7 sm:p-8 border-2 border-[#D4AF37] shadow-xl flex flex-col justify-between relative transform md:-translate-y-2">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#8B181B] text-[#F3E5AB] font-serif font-bold text-xs uppercase tracking-widest px-4 py-1 rounded-full shadow whitespace-nowrap">
                ★ Most Popular For Weddings ★
              </div>

              <div>
                <span className="text-xs sm:text-sm font-serif font-bold text-[#8B181B] uppercase tracking-wider block">
                  Gold Package
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C1810] mt-1">
                  Traditional Shubh Vivah
                </h3>
                <p className="text-sm sm:text-base text-stone-600 font-sans mt-1.5">
                  Full cultural wedding suite (Bengali, Bihari, Marwari &amp; Punjabi)
                </p>

                <div className="my-5">
                  <span className="text-4xl font-serif font-extrabold text-[#8B181B]">₹2,499</span>
                  <span className="text-sm text-stone-500 font-serif ml-1.5">one-time</span>
                </div>

                <div className="mb-6 p-3.5 bg-amber-50 rounded-xl border border-amber-300 space-y-1.5 text-sm font-serif">
                  <div className="flex items-center gap-1.5 text-[#8B181B] font-bold">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                    <span>Turnaround: Fast 12–24 Hours</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-700 text-xs sm:text-sm pt-0.5">
                    <span>⏳ Lifetime Forever</span>
                    <span>✏️ Unlimited Edits</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base font-sans text-[#4A3B32]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Everything in Silver package</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Multi-ritual schedule with Calendar add</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Family lineage &amp; couple photo profiles</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Personalized guest link generator tool</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Host RSVP &amp; Feast Management Portal</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>English &amp; native language toggle</span>
                  </li>
                </ul>
              </div>

              <a
                href={whatsappInquiryUrl("Gold Wedding Package (₹2,499)")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#8B181B] text-[#F3E5AB] font-sans font-bold text-sm sm:text-base text-center shadow-lg hover:bg-[#5E0B0E] transition-colors whitespace-nowrap"
              >
                Book Gold Wedding Package
              </a>
            </div>

            {/* Platinum Tier */}
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs sm:text-sm font-serif font-bold text-[#997819] uppercase tracking-wider block">
                  Platinum Package
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C1810] mt-1">
                  Royal Multi-Day Grand Gala
                </h3>
                <p className="text-sm sm:text-base text-stone-600 font-sans mt-1.5">
                  Destination weddings &amp; custom multi-event extravaganzas
                </p>

                <div className="my-5">
                  <span className="text-4xl font-serif font-extrabold text-[#8B181B]">₹4,999</span>
                  <span className="text-sm text-stone-500 font-serif ml-1.5">one-time</span>
                </div>

                <div className="mb-6 p-3.5 bg-purple-50/70 rounded-xl border border-purple-200 space-y-1.5 text-sm font-serif">
                  <div className="flex items-center gap-1.5 text-purple-900 font-bold">
                    <Clock className="w-4 h-4 text-purple-600" />
                    <span>Turnaround: VIP Express 6–12 Hours</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-700 text-xs sm:text-sm pt-0.5">
                    <span>⏳ Lifetime + Cloud</span>
                    <span>✏️ Instant On-Call</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base font-sans text-[#4A3B32]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Everything in Gold package</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Unlimited sub-events (Tilak, Sangeet, Reception)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Custom animations &amp; interactive mini-games</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Multi-venue map support for all days</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Dedicated RSVP coordinator desk</span>
                  </li>
                </ul>
              </div>

              <a
                href={whatsappInquiryUrl("Platinum Royal Package (₹4,999)")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full py-3.5 px-4 rounded-xl border-2 border-[#8B181B] text-[#8B181B] font-sans font-bold text-sm sm:text-base text-center hover:bg-[#8B181B] hover:text-white transition-colors whitespace-nowrap"
              >
                Book Platinum Package
              </a>
            </div>
          </div>

          {/* Order-to-Delivery Process Timeline */}
          <div className="mt-16 pt-12 border-t border-[#D4AF37]/40">
            <div className="text-center mb-10">
              <span className="text-xs sm:text-sm font-serif uppercase tracking-widest text-[#8B181B] font-bold">
                Order-To-Launch Timeline
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C1810] mt-1">
                From Booking to WhatsApp Sharing in 24 Hours
              </h3>
              <p className="text-sm sm:text-base text-stone-600 font-serif max-w-lg mx-auto mt-2">
                Zero complicated software hurdles. Our team at Uddipta Tech Solutions coordinates directly with your family.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#8B181B] text-[#F3E5AB] text-xs font-bold font-serif">
                  Hour 00:00 • Step 01
                </span>
                <h4 className="font-bold font-serif text-base sm:text-lg text-[#2C1810]">
                  Share Details on WhatsApp
                </h4>
                <p className="text-sm text-stone-600 font-serif leading-relaxed">
                  Send names, rituals schedule, venue Google Map, and photos directly on WhatsApp.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#8B181B] text-[#F3E5AB] text-xs font-bold font-serif">
                  Hour 06:00 • Step 02
                </span>
                <h4 className="font-bold font-serif text-base sm:text-lg text-[#2C1810]">
                  Bespoke Crafting &amp; Staging
                </h4>
                <p className="text-sm text-stone-600 font-serif leading-relaxed">
                  We build your custom theme with interactive animations, Google Maps, RSVP counter, and UPI shagun.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/50 shadow-sm space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#8B181B] text-[#F3E5AB] text-xs font-bold font-serif">
                  Hour 12–18 • Step 03
                </span>
                <h4 className="font-bold font-serif text-base sm:text-lg text-[#2C1810]">
                  Family Review &amp; Edits
                </h4>
                <p className="text-sm text-stone-600 font-serif leading-relaxed">
                  Preview your live staging link on phone. Any text, photo, or schedule tweaks are done within 2 hours.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-emerald-400 bg-gradient-to-b from-white to-emerald-50/40 shadow-sm space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-bold font-serif">
                  Within 24 Hrs • Step 04
                </span>
                <h4 className="font-bold font-serif text-base sm:text-lg text-emerald-950">
                  Ready to Share on WhatsApp!
                </h4>
                <p className="text-sm text-stone-600 font-serif leading-relaxed">
                  Your link <code className="bg-white px-1.5 py-0.5 text-xs rounded text-emerald-800 border border-emerald-200">utsavpatra.uddiptatech.com/your-event</code> goes live for 500+ guests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. Host Management Portal Spotlight */}
      <HostDashboardSpotlight />

      {/* 5C. Celebration Highlights */}
      <TestimonialsSection />

      {/* 5D. Agency & Wedding Planner Partnership Program */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#2C1810] via-[#381B15] to-[#20100C] text-[#F3E5AB] relative overflow-hidden" id="partners">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#8B181B]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-bold text-[#F3E5AB] uppercase tracking-wider mb-4">
              <Handshake className="w-4 h-4 text-[#D4AF37]" />
              <span>B2B &amp; Agency Partner Program</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#FDFBF7] tracking-tight leading-tight">
              Grow Your Event Business with <br className="hidden sm:inline" />
              <span className="text-[#E5C158] italic font-normal">White-Label Digital E-Patras</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-300 font-serif leading-relaxed">
              For <strong>Wedding Planners, Event Agencies, Photography Studios &amp; Card Printers</strong> across India — offer bespoke interactive invitations with zero tech overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-[#D4AF37]/30 rounded-2xl p-6 backdrop-blur-sm hover:border-[#D4AF37] transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#E5C158] mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                100% White-Label
              </h3>
              <p className="text-sm font-serif text-stone-300 leading-relaxed">
                Deliver under your own agency branding or co-branded with your studio logo.
              </p>
            </div>

            <div className="bg-white/5 border border-[#D4AF37]/30 rounded-2xl p-6 backdrop-blur-sm hover:border-[#D4AF37] transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-400 mb-4">
                <Percent className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                25%+ Partner Margins
              </h3>
              <p className="text-sm font-serif text-stone-300 leading-relaxed">
                Wholesale partner pricing lets you bundle digital invitations into client packages profitably.
              </p>
            </div>

            <div className="bg-white/5 border border-[#D4AF37]/30 rounded-2xl p-6 backdrop-blur-sm hover:border-[#D4AF37] transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400/50 flex items-center justify-center text-purple-400 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                Express 6-Hour Delivery
              </h3>
              <p className="text-sm font-serif text-stone-300 leading-relaxed">
                Priority turnaround for client pitches, urgent RSVP blasts, and last-minute schedule edits.
              </p>
            </div>

            <div className="bg-white/5 border border-[#D4AF37]/30 rounded-2xl p-6 backdrop-blur-sm hover:border-[#D4AF37] transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                Dedicated WhatsApp Desk
              </h3>
              <p className="text-sm font-serif text-stone-300 leading-relaxed">
                Direct channel with Uddipta Tech Solutions concierge for quick proofing and multi-event tracking.
              </p>
            </div>
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#D4AF37]/20 via-[#8B181B]/40 to-[#D4AF37]/20 border border-[#D4AF37]/50 text-center max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-3xl font-serif font-bold text-white mb-3">
              Ready to Partner With Our Digital E-Patra Studio?
            </h3>
            <p className="text-sm sm:text-base font-serif text-[#F3E5AB]/90 max-w-lg mx-auto mb-6">
              Let's collaborate to delight your wedding &amp; event clients while growing your studio revenue.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={agencyInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm sm:text-base font-bold shadow-lg transition-all active:scale-95 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Join Agency Partner Network</span>
              </a>
              <a
                href="tel:+916203868358"
                className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-[#D4AF37] text-[#F3E5AB] text-sm sm:text-base font-serif font-semibold transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call +91 62038 68358</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive FAQ Section */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto" id="faq">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#8B181B]/10 border border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-bold text-[#8B181B] uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#8B181B]">
            Everything You Need to Know
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-serif max-w-md mx-auto mt-2">
            Clear answers on delivery timelines, cultural customization, Digital Shagun, and partnerships.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-[#D4AF37]/40 shadow-sm overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-base sm:text-lg text-[#2C1810] hover:text-[#8B181B] transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#8B181B]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-sm sm:text-base font-serif text-[#5C4B43] leading-relaxed border-t border-amber-100 bg-[#FFFDF9]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Contact & WhatsApp Call to Action */}
      <section className="py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center" id="contact">
        <div className="bg-gradient-to-b from-[#FFFDF9] to-[#FAF6EE] rounded-3xl p-8 sm:p-12 border-2 border-[#D4AF37] shadow-xl">
          <span className="text-xs sm:text-sm uppercase font-serif tracking-widest text-[#8B181B] font-bold block mb-2">
            Ready to Celebrate?
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B181B]">
            Launch Your Event E-Patra in 24 Hours
          </h2>
          <p className="mt-4 text-sm sm:text-base font-serif text-[#5C4B43] max-w-lg mx-auto leading-relaxed">
            Message us on WhatsApp with your event details, ceremony timings, and venue. We craft your invitation and have it ready within 24 hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappInquiryUrl("Direct Inquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm sm:text-base font-semibold shadow-lg transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Message Our Team on WhatsApp</span>
            </a>

            <a
              href="tel:+916203868358"
              className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full border-2 border-[#8B181B] text-[#8B181B] text-sm sm:text-base font-serif font-bold hover:bg-[#8B181B] hover:text-white transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Call: +91 62038 68358</span>
            </a>

            <a
              href="mailto:uddipta.techsolutions@gmail.com"
              className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full border border-stone-300 bg-white text-[#2C1810] text-sm sm:text-base font-serif font-semibold hover:bg-stone-50 transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4 text-[#8B181B]" />
              <span>uddipta.techsolutions@gmail.com</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 text-xs sm:text-sm font-serif text-[#5C4B43] flex flex-wrap items-center justify-center gap-3">
            <span>
              ✨ A brand of{' '}
              <a
                href="https://www.uddiptatech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#8B181B] hover:underline"
              >
                Uddipta Tech Solutions
              </a>
            </span>
            <span>•</span>
            <span>🇮🇳 Serving Pan-India (Kolkata, Ranchi, Jamshedpur, Delhi NCR, Mumbai, Patna, Bengaluru) &amp; Global NRI Families</span>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="py-10 px-4 text-center text-sm font-serif text-stone-600 border-t border-stone-200 bg-white/60">
        <p className="font-semibold text-stone-800 text-base">
          utsavpatra.uddiptatech.com — उत्सवपत्र • Cultural Digital Celebrations &amp; Invitations
        </p>
        <p className="mt-1.5 text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Sacred E-Patras for Indian Weddings (Bengali, Bihari, Marwari, Punjabi), Annaprashan (Rice Ceremony), 1st Birthdays, and Griha Pravesh.
        </p>
        <p className="mt-2 text-xs text-stone-500">
          Pan-India Delivery: Kolkata • Ranchi • Jamshedpur • Siliguri • Dhanbad • Durgapur • Delhi NCR • Patna • Mumbai • Bengaluru • NRI Diaspora (USA, UK, Canada, UAE)
        </p>
        <p className="mt-3 text-xs text-stone-500">
          © {new Date().getFullYear()} UtsavPatra by{' '}
          <a
            href="https://www.uddiptatech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#8B181B]"
          >
            Uddipta Tech Solutions
          </a>
          . All rights reserved. • Concierge &amp; Support: +91 62038 68358 • uddipta.techsolutions@gmail.com
        </p>
      </footer>

    </div>
  );
};
