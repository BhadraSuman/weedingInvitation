import React from 'react';
import { Sparkles } from 'lucide-react';

export const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 text-center">
    <div className="w-12 h-12 rounded-full bg-[#8B181B]/10 border border-[#D4AF37]/50 flex items-center justify-center text-[#8B181B] animate-pulse">
      <Sparkles className="w-6 h-6 text-[#D4AF37]" />
    </div>
    <p className="mt-3 text-xs font-serif tracking-widest uppercase text-[#8B181B]/80">
      Preparing Celebration Patrika...
    </p>
  </div>
);
