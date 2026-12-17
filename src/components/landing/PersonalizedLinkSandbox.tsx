import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Copy, Check, ArrowRight, MessageCircle } from 'lucide-react';

export const PersonalizedLinkSandbox: React.FC = () => {
  const [guestName, setGuestName] = useState('Uncle Sharma Ji & Family');
  const [selectedCulture, setSelectedCulture] = useState<'north' | 'bengali'>('bengali');
  const [copied, setCopied] = useState(false);

  const coupleName = selectedCulture === 'north' ? 'Sandeep & Priya' : 'Anirban & Deboleena';
  const generatedUrl = `https://utsavpatra.uddiptatech.com/your-event?to=${encodeURIComponent(guestName.trim() || 'Respected Guest')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getWhatsAppShareUrl = () => {
    const text = encodeURIComponent(
      `🙏 Namaste ${guestName}!\n\nWith joyful hearts and folded hands, we cordially invite you and your family to celebrate the wedding of ${coupleName}.\n\n✨ Tap to open your personalized wax-sealed invitation patrika:\n${generatedUrl}\n\nWe eagerly await your gracious presence and blessings!`
    );
    return `https://wa.me/?text=${text}`;
  };

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto" id="personalization-engine">
      <div className="rounded-3xl p-6 sm:p-12 border-2 border-[#D4AF37] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5E8] to-[#FFFDF9] shadow-xl relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#8B181B] text-[#F3E5AB] text-xs sm:text-sm font-serif font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>VIP Guest Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#8B181B] leading-tight">
            Greet Every Relative By Name
          </h2>

          <p className="text-base sm:text-lg font-serif text-[#5C4B43] leading-relaxed">
            Generate unique invitation links for every family. Their name appears right on the opening wax seal and across the invitation.
          </p>
        </div>

        {/* Interactive Link Tester Sandbox */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/50 shadow-md max-w-2xl mx-auto">
          <h3 className="text-sm sm:text-base font-serif font-bold text-stone-800 uppercase tracking-wider mb-4">
            ✨ Try the Guest Personalization Preview
          </h3>

          <div className="space-y-5">
            {/* Input Name */}
            <div>
              <label className="block text-sm font-serif font-bold text-stone-700 mb-2">
                Enter any relative or family name:
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {['Uncle Sharma Ji & Family', 'Joydeep Da & Family', 'Priya Di & Family'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGuestName(preset)}
                    className="text-xs sm:text-sm font-serif px-3 py-1.5 rounded-full bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 border border-stone-200 transition-colors"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Uncle Sharma Ji & Family"
                className="w-full text-base font-serif px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#8B181B] focus:border-transparent outline-none"
              />
            </div>

            {/* Select Tradition Preview */}
            <div>
              <label className="block text-sm font-serif font-bold text-stone-700 mb-2">
                Select Tradition Style:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCulture('bengali')}
                  className={`p-3.5 rounded-xl border text-sm font-serif font-bold text-left transition-all ${
                    selectedCulture === 'bengali'
                      ? 'border-[#8B181B] bg-[#8B181B]/10 text-[#8B181B] shadow-sm'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  🪔 Bengali Shubh Bibaha
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCulture('north')}
                  className={`p-3.5 rounded-xl border text-sm font-serif font-bold text-left transition-all ${
                    selectedCulture === 'north'
                      ? 'border-[#0D4A36] bg-[#0D4A36]/10 text-[#0D4A36] shadow-sm'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  🚩 North Indian Shubh Vivah
                </button>
              </div>
            </div>

            {/* Live Generated Preview Box */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-serif font-bold text-amber-900">
                  🏷️ Wax Seal Greeting Preview:
                </span>
                <span className="px-2.5 py-0.5 rounded bg-white text-amber-800 font-serif font-bold text-xs border border-amber-200">
                  VIP Guest Badge
                </span>
              </div>

              <div className="p-4 bg-white rounded-lg border border-amber-300 text-center shadow-inner space-y-1">
                <span className="text-xs text-amber-700 uppercase font-serif tracking-widest block font-bold">
                  ॥ सादर आमंत्रण • Cordially Invited ॥
                </span>
                <span className="text-xl sm:text-2xl font-bold font-serif text-[#8B181B] block">
                  {guestName || 'Your Honored Guest'}
                </span>
                <span className="text-xs sm:text-sm text-stone-600 font-serif block">
                  Honored with family for {coupleName}'s wedding
                </span>
              </div>

              <div className="text-xs sm:text-sm font-mono text-stone-700 bg-white/90 p-2.5 rounded border border-stone-200 break-all select-all">
                {generatedUrl}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  to="/tryout"
                  className="flex-1 min-w-[160px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#8B181B] hover:bg-[#681013] text-[#F3E5AB] font-serif text-sm font-bold shadow-md transition-transform hover:scale-[1.02] whitespace-nowrap"
                >
                  <span>Build Your Own Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 py-3 px-4 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 font-serif text-sm font-bold transition-all shadow-sm whitespace-nowrap shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Sample'}</span>
                </button>

                <a
                  href={getWhatsAppShareUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-serif text-sm font-bold transition-transform hover:scale-[1.02] shadow-sm whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Share Format</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
