import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { getWeddingBySlug } from '../data/weddings';
import { EnvelopeIntro } from '../components/EnvelopeIntro';
import { AudioPlayer } from '../components/AudioPlayer';
import { LanguageToggle } from '../components/LanguageToggle';
import { RouteFallback } from '../components/common/RouteFallback';
import { Language } from '../types/wedding';
import { audioManager } from '../utils/audioManager';
import { usePageMeta } from '../utils/seo';
import { Sparkles, Home } from 'lucide-react';

const BengaliWeddingView = lazy(() => import('../components/views/BengaliWeddingView').then(m => ({ default: m.BengaliWeddingView })));
const BihariMarwariWeddingView = lazy(() => import('../components/views/BihariMarwariWeddingView').then(m => ({ default: m.BihariMarwariWeddingView })));
const AnnaprashanView = lazy(() => import('../components/views/AnnaprashanView').then(m => ({ default: m.AnnaprashanView })));
const BirthdayView = lazy(() => import('../components/views/BirthdayView').then(m => ({ default: m.BirthdayView })));
const Chibi3dWeddingView = lazy(() => import('../components/views/Chibi3dWeddingView').then(m => ({ default: m.Chibi3dWeddingView })));
const BollywoodPremiereView = lazy(() => import('../components/views/BollywoodPremiereView').then(m => ({ default: m.BollywoodPremiereView })));
const WeddingGazetteView = lazy(() => import('../components/views/WeddingGazetteView').then(m => ({ default: m.WeddingGazetteView })));
const VivahExpressView = lazy(() => import('../components/views/VivahExpressView').then(m => ({ default: m.VivahExpressView })));
const MithilaVivahView = lazy(() => import('../components/views/MithilaVivahView').then(m => ({ default: m.MithilaVivahView })));
const PotKathaView = lazy(() => import('../components/views/PotKathaView').then(m => ({ default: m.PotKathaView })));
const SholaWeddingView = lazy(() => import('../components/views/SholaWeddingView').then(m => ({ default: m.SholaWeddingView })));
const RanglaPunjabView = lazy(() => import('../components/views/RanglaPunjabView').then(m => ({ default: m.RanglaPunjabView })));

export const WeddingSlugPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [lang, setLang] = useState<Language>('native');

  const guestName = searchParams.get('to') || searchParams.get('guest') || undefined;

  const weddingEntry = getWeddingBySlug(slug || '');

  // Configure template-specific audio track
  useEffect(() => {
    if (weddingEntry?.template?.audioTrack) {
      audioManager.setTrack(weddingEntry.template.audioTrack, weddingEntry.cultureType);
    }
  }, [weddingEntry]);

  // Automatically stop background music when user navigates away or unmounts the page
  useEffect(() => {
    return () => {
      audioManager.stop();
    };
  }, []);

  const pageTitle = weddingEntry
    ? (guestName ? `${guestName}'s Invitation • ${weddingEntry.title}` : weddingEntry.title)
    : 'Invitation Not Found | UtsavPatra';

  const pageDesc = weddingEntry
    ? (guestName
        ? `Namaste ${guestName}! You are warmly invited to grace our celebrations. Tap to open your personalized invitation.`
        : `${weddingEntry.template.cultureLabel} • ${weddingEntry.template.quotes.weddingTitle}. ${weddingEntry.template.cultureTagline}`)
    : 'This celebration invitation link does not exist on UtsavPatra.';

  usePageMeta({
    title: pageTitle,
    description: pageDesc,
    canonicalPath: weddingEntry ? `/${weddingEntry.slug}` : `/${slug || ''}`,
    robots: weddingEntry ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow',
    ogImage: weddingEntry?.previewImage,
  });

  if (!weddingEntry) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-[#8B181B]/10 border border-[#D4AF37] flex items-center justify-center text-[#8B181B] mb-4">
          <Sparkles className="w-8 h-8 text-[#D4AF37]" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-[#8B181B]">
          Invitation Not Found
        </h1>
        <p className="text-sm font-serif text-stone-600 max-w-md mt-2">
          The event invitation link <code className="bg-stone-100 px-2 py-0.5 rounded text-[#8B181B]">/{slug}</code> does not exist or may have been updated.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/anirban-weds-deboleena"
            className="px-4 py-2 rounded-full bg-[#8B181B] text-[#F3E5AB] font-serif text-xs font-bold shadow hover:bg-[#5E0B0E] whitespace-nowrap shrink-0"
          >
            🪔 Bengali Wedding
          </Link>
          <Link
            to="/sandeep-weds-priya"
            className="px-4 py-2 rounded-full bg-[#0D4A36] text-[#E5C158] font-serif text-xs font-bold shadow hover:bg-[#042017] whitespace-nowrap shrink-0"
          >
            🚩 Shubh Vivah — North Indian Traditions
          </Link>
          <Link
            to="/aarav-annaprashan"
            className="px-4 py-2 rounded-full bg-[#D97706] text-white font-serif text-xs font-bold shadow hover:bg-[#B45309] whitespace-nowrap shrink-0"
          >
            🥣 Annaprashan (Rice Ceremony)
          </Link>
          <Link
            to="/ananya-turns-1"
            className="px-4 py-2 rounded-full bg-[#7C3AED] text-white font-serif text-xs font-bold shadow hover:bg-[#5B21B6] whitespace-nowrap shrink-0"
          >
            🎂 1st Birthday Gala
          </Link>
          <Link
            to="/"
            className="px-4 py-2 rounded-full border border-stone-300 bg-white text-stone-700 font-serif text-xs font-bold shadow-sm hover:bg-stone-50 whitespace-nowrap shrink-0"
          >
            UtsavPatra Home
          </Link>
        </div>
      </div>
    );
  }

  const { template, cultureType } = weddingEntry;

  // New Stitch-designed templates render with their own complete standalone aesthetic
  if (cultureType === 'wedding_gazette') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <WeddingGazetteView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'bollywood_premiere') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <BollywoodPremiereView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'vivah_express') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <VivahExpressView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'mithila') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <MithilaVivahView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'pot_katha') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <PotKathaView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'shola') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <SholaWeddingView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  if (cultureType === 'rangla_punjab') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <RanglaPunjabView
          template={template}
          lang={lang}
          guestName={guestName}
          onLangChange={setLang}
        />
      </Suspense>
    );
  }

  return (
    <div
      className="min-h-screen font-sans selection:bg-[#8B181B] selection:text-[#F3E5AB] transition-colors duration-500 relative"
      style={{
        backgroundColor: template.colors.bgParchment,
        color: template.colors.textColor
      }}
    >
      {/* 1. Envelope Opening Screen */}
      {!isEnvelopeOpen && (
        <EnvelopeIntro
          template={template}
          lang={lang}
          guestName={guestName}
          onOpen={() => setIsEnvelopeOpen(true)}
        />
      )}

      {/* Global Controls */}
      <LanguageToggle currentLang={lang} template={template} onToggle={setLang} />
      <AudioPlayer />

      {/* Render the specific cultural UI layout */}
      <main className={`transition-opacity duration-1000 ${isEnvelopeOpen ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}>
        <Suspense fallback={<RouteFallback />}>
          {cultureType === 'bengali' && (
            <BengaliWeddingView
              template={template}
              lang={lang}
              guestName={guestName}
            />
          )}
          {cultureType === 'bihari_marwari' && (
            <BihariMarwariWeddingView
              template={template}
              lang={lang}
              guestName={guestName}
            />
          )}
          {cultureType === 'annaprashan' && (
            <AnnaprashanView
              template={template}
              lang={lang}
              guestName={guestName}
            />
          )}
          {cultureType === 'birthday' && (
            <BirthdayView
              template={template}
              lang={lang}
              guestName={guestName}
            />
          )}
          {cultureType === 'chibi_3d' && (
            <Chibi3dWeddingView
              template={template}
              lang={lang}
              guestName={guestName}
            />
          )}
        </Suspense>
      </main>
    </div>
  );
};
