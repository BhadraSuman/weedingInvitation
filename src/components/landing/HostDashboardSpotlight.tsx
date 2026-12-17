import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Eye,
  Send,
  ArrowRight,
  MessageCircle,
  BarChart3,
} from 'lucide-react';

export const HostDashboardSpotlight: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto" id="host-portal">
      <div className="rounded-3xl p-6 sm:p-12 bg-gradient-to-br from-[#1C1917] via-[#292524] to-[#1C1917] text-white shadow-2xl border-2 border-[#D4AF37] relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#8B181B]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text Column (6 cols) */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs sm:text-sm font-serif font-bold uppercase tracking-wider">
              <BarChart3 className="w-4 h-4 text-[#D4AF37]" />
              <span>Host Management Portal</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
              More Than a Pretty Card — Full Guest Control
            </h2>

            <p className="text-sm sm:text-base font-serif text-stone-300 leading-relaxed">
              Managing 300+ wedding guests over WhatsApp groups is chaotic. UtsavPatra gives hosts one organized hub to track responses and meal counts.
            </p>

            <ul className="space-y-3 text-sm sm:text-base font-serif text-stone-200 text-left pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Real-time RSVP Count:</strong> Track exact heads (Adults + Kids) for venue planning.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Link Engagement:</strong> See which relatives opened their card and when.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>1-Click WhatsApp Reminder:</strong> Politely nudge pending guests without awkward calls.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Catering Diet Breakdown:</strong> Exact Traditional vs. Satvik Veg counts to stop food waste.</span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/host-dashboard"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#B89628] text-stone-950 font-serif font-bold text-sm sm:text-base shadow-xl transition-transform hover:scale-105"
              >
                <span>Open Host Portal Preview</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive UI Mockup Column (6 cols) */}
          <div className="lg:col-span-6 bg-stone-900/90 rounded-2xl p-5 sm:p-6 border border-stone-700 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-stone-200 font-bold">Host Portal • Sample Event</span>
              </div>
              <span className="text-xs font-mono text-stone-300 bg-stone-800 px-2.5 py-0.5 rounded">Live Sync</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 my-4">
              <div className="bg-stone-800/80 p-3 rounded-xl text-center border border-stone-700">
                <span className="text-xs text-stone-400 uppercase font-mono block">Invited</span>
                <span className="text-xl font-bold text-white font-mono">260</span>
              </div>
              <div className="bg-emerald-950/40 p-3 rounded-xl text-center border border-emerald-800/50">
                <span className="text-xs text-emerald-400 uppercase font-mono block">Opened</span>
                <span className="text-xl font-bold text-emerald-400 font-mono">214 (82%)</span>
              </div>
              <div className="bg-blue-950/40 p-3 rounded-xl text-center border border-blue-800/50">
                <span className="text-xs text-blue-400 uppercase font-mono block">Attending</span>
                <span className="text-xl font-bold text-blue-400 font-mono">182 Heads</span>
              </div>
            </div>

            <div className="space-y-2.5 text-sm font-serif">
              <div className="p-3 rounded-xl bg-stone-800/60 flex items-center justify-between border border-stone-700">
                <div>
                  <div className="font-bold text-stone-100">Sharma Ji &amp; Family</div>
                  <div className="text-xs text-emerald-400 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> Opened 2h ago • 4 Adults
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-900/60 text-blue-200 text-xs font-bold border border-blue-700">
                  Confirmed
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-800/60 flex items-center justify-between border border-stone-700">
                <div>
                  <div className="font-bold text-stone-100">Rajeev &amp; Sunita Agarwal</div>
                  <div className="text-xs text-amber-400 flex items-center gap-1">
                    <Send className="w-3.5 h-3.5" /> Awaiting RSVP
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5" /> Remind
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-800/60 flex items-center justify-between border border-stone-700">
                <div>
                  <div className="font-bold text-stone-100">Dr. Debabrata Roy</div>
                  <div className="text-xs text-stone-400">
                    Opened yesterday • 2 Adults, 1 Child
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-900/60 text-amber-200 text-xs font-bold border border-amber-700">
                  Pending Diet
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800 text-center">
              <span className="text-xs sm:text-sm font-serif text-[#D4AF37]">
                ✨ Included complimentary with Gold &amp; Platinum Packages
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
