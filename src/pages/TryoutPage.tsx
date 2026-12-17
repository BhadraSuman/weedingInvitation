import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TemplateId } from '../types/wedding';
import { usePageMeta } from '../utils/seo';
import {
  DemoFormData,
  defaultDemoData,
  encodeDemoDataToParams,
  saveCapturedLead
} from '../utils/demoGenerator';
import {
  Sparkles,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Baby,
  Cake,
  Home,
  CheckCircle2,
  Wand2,
  Phone,
  CreditCard,
  Image as ImageIcon,
  Train,
  Newspaper,
  Film,
  Music,
  Utensils
} from 'lucide-react';

const samplePresets: Record<TemplateId, DemoFormData> = {
  bengali: {
    theme: 'bengali',
    groomName: 'Subhajit',
    brideName: 'Debasmita',
    childName: '',
    eventDate: '2027-12-18',
    eventTime: '07:30 PM',
    venueName: 'Swabhumi The Heritage Plaza',
    city: 'Kolkata',
    upiId: 'subhajit@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/bengali-couple.jpg'
  },
  bihari_marwari: {
    theme: 'bihari_marwari',
    groomName: 'Aditya',
    brideName: 'Riddhi',
    childName: '',
    eventDate: '2027-11-24',
    eventTime: '08:00 PM',
    venueName: 'Hotel Maurya Grand Ballroom',
    city: 'Patna',
    upiId: 'aditya@okhdfcbank',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg'
  },
  chibi_3d: {
    theme: 'chibi_3d',
    groomName: 'Kunal',
    brideName: 'Shreya',
    childName: '',
    eventDate: '2027-12-18',
    eventTime: '07:30 PM',
    venueName: 'The Oberoi Sukhvilas Spa Resort',
    city: 'Chandigarh',
    upiId: 'kunalshreya@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/chibi_couple.jpg'
  },
  annaprashan: {
    theme: 'annaprashan',
    groomName: '',
    brideName: '',
    childName: 'Reyansh',
    eventDate: '2027-11-10',
    eventTime: '11:30 AM',
    venueName: 'Club Verde Vista Banquet',
    city: 'Kolkata',
    upiId: 'parents@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/baby-aarav.jpg'
  },
  birthday: {
    theme: 'birthday',
    groomName: '',
    brideName: '',
    childName: 'Princess Kiara',
    eventDate: '2027-10-25',
    eventTime: '05:30 PM',
    venueName: 'The Westin Lawn',
    city: 'Bengaluru',
    upiId: 'kiaraparty@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/princess-ananya.jpg'
  },
  royal_north: {
    theme: 'royal_north',
    groomName: 'Kabir',
    brideName: 'Meera',
    childName: '',
    eventDate: '2027-12-20',
    eventTime: '08:00 PM',
    venueName: 'Jai Mahal Palace',
    city: 'Jaipur',
    upiId: '',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg'
  },
  south_indian: {
    theme: 'south_indian',
    groomName: 'Karthik',
    brideName: 'Deepa',
    childName: '',
    eventDate: '2027-11-15',
    eventTime: '06:00 AM',
    venueName: 'Mayor Ramanathan Chettiar Hall',
    city: 'Chennai',
    upiId: '',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/south-bride.jpg'
  },
  modern_minimal: {
    theme: 'modern_minimal',
    groomName: 'Rohan',
    brideName: 'Natasha',
    childName: '',
    eventDate: '2027-12-05',
    eventTime: '06:30 PM',
    venueName: 'Soho House Banquet',
    city: 'Mumbai',
    upiId: '',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg'
  },
  bollywood_premiere: {
    theme: 'bollywood_premiere',
    groomName: 'Anirban',
    brideName: 'Deboleena',
    childName: '',
    eventDate: '2027-12-26',
    eventTime: '06:30 PM',
    venueName: 'The Grand Palace Studios',
    city: 'Mumbai',
    upiId: 'anirban@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/bollywood_poster.jpg',
    movieTagline: 'A Blockbuster Romance Written in the Stars — 100% Certified Fresh',
    directorCredit: 'Directed by Destiny • Produced by Two Loving Families'
  },
  wedding_gazette: {
    theme: 'wedding_gazette',
    groomName: 'Anirban',
    brideName: 'Deboleena',
    childName: '',
    eventDate: '2027-12-12',
    eventTime: '06:30 PM',
    venueName: 'The Heritage Townhall Lawns',
    city: 'Kolkata',
    upiId: 'anirban@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/vintage_gazette.jpg',
    newspaperHeadline: 'HISTORIC NUPTIAL ALLIANCE DECLARED; CITY BRACES FOR BIRIYANI!',
    newspaperSubhead: 'Seven Sacred Pheras Scheduled Under Auspicious Planetary Alignment'
  },
  vivah_express: {
    theme: 'vivah_express',
    groomName: 'Sandeep',
    brideName: 'Priya',
    childName: '',
    eventDate: '2027-12-26',
    eventTime: '06:30 PM',
    venueName: 'Vivah Dham Junction',
    city: 'Noida NCR',
    upiId: 'sandeep@okaxis',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg',
    trainName: 'BHARAT VIVAH EXPRESS #2027',
    trainPnr: '2612-ANIDEB'
  },
  mithila: {
    theme: 'mithila',
    groomName: 'Abhishek',
    brideName: 'Maithili',
    childName: '',
    eventDate: '2027-11-22',
    eventTime: '08:30 PM',
    venueName: 'Raj Darbhanga Palace',
    city: 'Darbhanga',
    upiId: 'mithilavivah@upi',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg',
    bhojSpecialty: 'Macha-Bhaat (Rohu & Katla), Ol Tarua & Makhana Kheer'
  },
  pot_katha: {
    theme: 'pot_katha',
    groomName: 'Debashish',
    brideName: 'Aditi',
    childName: '',
    eventDate: '2027-12-12',
    eventTime: '06:45 PM',
    venueName: 'Sovabazar Rajbari',
    city: 'Kolkata',
    upiId: 'aditi.debashish@upi',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/bengali-couple.jpg',
    bhojSpecialty: 'Daab Chingri, Ilish Bhapa & Basanti Pulao'
  },
  shola: {
    theme: 'shola',
    groomName: 'Anindya',
    brideName: 'Mahashweta',
    childName: '',
    eventDate: '2027-12-12',
    eventTime: '06:45 PM',
    venueName: 'Sovabazar Rajbari Natmandir',
    city: 'Kolkata',
    upiId: 'sholavivah@upi',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/bengali_cinematic.jpg',
    bhojSpecialty: 'Bhetki Paturi, Chingri Malai & Gobindobhog Pulao'
  },
  rangla_punjab: {
    theme: 'rangla_punjab',
    groomName: 'Manpreet',
    brideName: 'Simran',
    childName: '',
    eventDate: '2027-11-28',
    eventTime: '09:30 AM',
    venueName: 'Heritage Haveli Resort Lawn',
    city: 'Amritsar',
    upiId: 'ranglapunjab@upi',
    whatsappNumber: '',
    customPhotoUrl: '/images/couples/north-couple.jpg',
    punjabiSlogan: 'Chak De Phatte! Non-Stop Bhangra & Celebration!'
  }
};

export const TryoutPage: React.FC = () => {
  usePageMeta({
    title: 'Free Live Digital Invitation Preview Maker | UtsavPatra',
    description:
      'Create your personalized cultural digital wedding, Annaprashan, or 1st birthday invitation live preview in 60 seconds and share directly on WhatsApp.',
    canonicalPath: '/tryout',
  });

  const navigate = useNavigate();
  const [formData, setFormData] = useState<DemoFormData>(defaultDemoData);

  const handleThemeChange = (theme: TemplateId) => {
    const preset = samplePresets[theme] || defaultDemoData;
    setFormData({
      ...formData,
      theme,
      groomName: preset.groomName || formData.groomName,
      brideName: preset.brideName || formData.brideName,
      childName: preset.childName || formData.childName,
      venueName: preset.venueName || formData.venueName,
      city: preset.city || formData.city,
      trainName: preset.trainName,
      trainPnr: preset.trainPnr,
      newspaperHeadline: preset.newspaperHeadline,
      newspaperSubhead: preset.newspaperSubhead,
      movieTagline: preset.movieTagline,
      directorCredit: preset.directorCredit,
      punjabiSlogan: preset.punjabiSlogan,
      bhojSpecialty: preset.bhojSpecialty
    });
  };

  const handleFillSample = () => {
    const preset = samplePresets[formData.theme] || defaultDemoData;
    setFormData(prev => ({
      ...preset,
      whatsappNumber: prev.whatsappNumber || '',
      leadName: prev.leadName || ''
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanPhone = formData.whatsappNumber.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      alert("Please enter a valid 10-digit WhatsApp number to receive your private 24-hour preview link.");
      return;
    }

    const submissionData: DemoFormData = {
      ...formData,
      whatsappNumber: cleanPhone,
      leadName: formData.leadName || (isBabyEvent ? formData.childName : `${formData.groomName} & ${formData.brideName}`),
      createdAt: Date.now()
    };

    // Save lead to system store for Uddipta Tech Solutions team
    saveCapturedLead(submissionData);

    try {
      localStorage.setItem('utsavpatra_demo_preview', JSON.stringify(submissionData));
    } catch {
      // ignore localStorage quota error
    }
    const query = encodeDemoDataToParams(submissionData);
    navigate(`/preview?${query}`);
  };

  const isBabyEvent = formData.theme === 'annaprashan' || formData.theme === 'birthday';

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1810] font-sans selection:bg-[#8B181B] selection:text-[#F3E5AB]">
      {/* 1. Header */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#D4AF37]/30 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#8B181B] flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4 text-[#F3E5AB]" />
          </div>
          <span className="font-serif font-extrabold text-lg sm:text-xl text-[#8B181B]">
            Utsav<span className="text-[#D4AF37]">Patra</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleFillSample}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-serif font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Wand2 className="w-3.5 h-3.5 text-amber-700" />
            <span className="hidden sm:inline">Auto-Fill Sample Data</span>
            <span className="sm:hidden">Sample</span>
          </button>

          <Link
            to="/"
            className="flex items-center gap-1 text-xs font-serif font-semibold text-stone-600 hover:text-[#8B181B]"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      {/* 2. Main Form Container */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Title & Introduction */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8B181B]/10 border border-[#D4AF37]/50 text-xs font-serif font-bold text-[#8B181B] uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>100% Free Instant Preview Generator</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#8B181B] tracking-tight leading-tight">
            Create Your Custom E-Patra <br className="hidden sm:inline" />
            <span className="text-[#997819] italic font-normal">Ready in 60 Seconds</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base font-serif text-[#5C4B43] max-w-lg mx-auto leading-relaxed">
            Enter your celebration details below. Your customized interactive invitation will generate instantly with countdown timer, maps, and opening envelope.
          </p>
        </div>

        {/* Form Box */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#D4AF37]/50 shadow-xl space-y-8">
          
          {/* Step 1: Select Cultural Celebration Universe */}
          <div>
            <label className="block text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold mb-3">
              Step 1: Choose Your Celebration Theme
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Bengali Wedding */}
              <button
                type="button"
                onClick={() => handleThemeChange('bengali')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'bengali'
                    ? 'border-[#8B181B] bg-[#FFF8F0] shadow-md ring-2 ring-[#8B181B]/20'
                    : 'border-stone-200 hover:border-amber-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#8B181B]/10 text-[#8B181B] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🪔
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C1810]">Bengali Wedding</h4>
                  <p className="text-xs sm:text-sm font-serif text-stone-600 mt-0.5">
                    Parchment scrolls, Topor &amp; Alpona motifs
                  </p>
                </div>
              </button>

              {/* Shubh Vivah — North Indian Traditions */}
              <button
                type="button"
                onClick={() => handleThemeChange('bihari_marwari')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'bihari_marwari'
                    ? 'border-[#0D4A36] bg-[#F2F9F5] shadow-md ring-2 ring-[#0D4A36]/20'
                    : 'border-stone-200 hover:border-emerald-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0D4A36]/10 text-[#0D4A36] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🚩
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C1810]">Shubh Vivah — North Indian Traditions</h4>
                  <p className="text-xs sm:text-sm font-serif text-stone-600 mt-0.5">
                    Emerald Darbar, Pure Sanskrit &amp; Hindi shlokas
                  </p>
                </div>
              </button>

              {/* 3D Pixar & Caricature Vivah */}
              <button
                type="button"
                onClick={() => handleThemeChange('chibi_3d')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'chibi_3d'
                    ? 'border-[#E11D48] bg-[#FFF1F2] shadow-md ring-2 ring-[#E11D48]/20'
                    : 'border-stone-200 hover:border-rose-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#E11D48]/10 text-[#E11D48] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  ✨
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C1810]">3D Animated Vivah</h4>
                  <p className="text-xs sm:text-sm font-serif text-stone-600 mt-0.5">
                    Pixar 3D characters, love story &amp; bouncy carnival
                  </p>
                </div>
              </button>

              {/* Bollywood Premiere */}
              <button
                type="button"
                onClick={() => handleThemeChange('bollywood_premiere')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'bollywood_premiere'
                    ? 'border-[#E50914] bg-[#FFF1F2] shadow-md ring-2 ring-[#E50914]/20'
                    : 'border-stone-200 hover:border-red-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🎬
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C1810]">The Grand Premiere (Bollywood &amp; OTT)</h4>
                  <p className="text-[11px] font-serif text-stone-500 mt-0.5">
                    Movie poster hero, OTT ceremony episodes &amp; star cast
                  </p>
                </div>
              </button>

              {/* The Wedding Gazette */}
              <button
                type="button"
                onClick={() => handleThemeChange('wedding_gazette')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'wedding_gazette'
                    ? 'border-[#1C1C16] bg-[#FAF5EB] shadow-md ring-2 ring-[#1C1C16]/20'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#1C1C16]/10 text-[#1C1C16] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  📰
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C1810]">The Wedding Gazette (Vintage Broadsheet)</h4>
                  <p className="text-[11px] font-serif text-stone-500 mt-0.5">
                    Retro newspaper masthead, halftone print &amp; crossword
                  </p>
                </div>
              </button>

              {/* Vivah Express */}
              <button
                type="button"
                onClick={() => handleThemeChange('vivah_express')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'vivah_express'
                    ? 'border-[#002046] bg-[#EFF4FF] shadow-md ring-2 ring-[#002046]/20'
                    : 'border-stone-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#002046]/10 text-[#002046] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🚂
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C1810]">Vivah Express (Railway Boarding Pass)</h4>
                  <p className="text-[11px] font-serif text-stone-500 mt-0.5">
                    IRCTC Special ticket, confirmed rubber stamp &amp; station route
                  </p>
                </div>
              </button>

              {/* Baby Annaprashan */}
              <button
                type="button"
                onClick={() => handleThemeChange('annaprashan')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'annaprashan'
                    ? 'border-[#D97706] bg-[#FFFBEB] shadow-md ring-2 ring-[#D97706]/20'
                    : 'border-stone-200 hover:border-amber-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🥣
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C1810]">Baby Annaprashan</h4>
                  <p className="text-[11px] font-serif text-stone-500 mt-0.5">
                    First Rice Ceremony with Thali Pariksha Game
                  </p>
                </div>
              </button>

              {/* 1st Birthday Gala */}
              <button
                type="button"
                onClick={() => handleThemeChange('birthday')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  formData.theme === 'birthday'
                    ? 'border-[#7C3AED] bg-[#F5F3FF] shadow-md ring-2 ring-[#7C3AED]/20'
                    : 'border-stone-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                  🎂
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C1810]">1st Birthday Gala</h4>
                  <p className="text-[11px] font-serif text-stone-500 mt-0.5">
                    Pastel carnival with interactive candle blowing
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Step 2: Names */}
          <div className="pt-4 border-t border-stone-200">
            <label className="block text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold mb-3">
              Step 2: Who Are We Celebrating?
            </label>

            {isBabyEvent ? (
              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                  Child's / Baby's Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master Aarav or Princess Ananya"
                  value={formData.childName}
                  onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                    Groom's Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul"
                    value={formData.groomName}
                    onChange={(e) => setFormData({ ...formData, groomName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                  />
                </div>
                <div>
                  <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                    Bride's Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pooja"
                    value={formData.brideName}
                    onChange={(e) => setFormData({ ...formData, brideName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Date, Time & Venue */}
          <div className="pt-4 border-t border-stone-200">
            <label className="block text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold mb-3">
              Step 3: Event Date &amp; Venue
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Celebration Date *</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Ceremony Time</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 07:00 PM onwards"
                  value={formData.eventTime}
                  onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Venue / Banquet Hall *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ITC Sonar / Hotel Maurya"
                  value={formData.venueName}
                  onChange={(e) => setFormData({ ...formData, venueName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                  City &amp; State
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kolkata / Patna / Delhi NCR"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Theme-Specific Signature Customization */}
          {(formData.theme === 'vivah_express' ||
            formData.theme === 'wedding_gazette' ||
            formData.theme === 'bollywood_premiere' ||
            formData.theme === 'rangla_punjab' ||
            formData.theme === 'mithila' ||
            formData.theme === 'pot_katha' ||
            formData.theme === 'shola') && (
            <div className="pt-4 border-t border-stone-200">
              <div className="bg-amber-50/70 p-4 sm:p-5 rounded-2xl border-2 border-amber-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Theme Signature Customization ({formData.theme.replace('_', ' ').toUpperCase()})</span>
                  </label>
                  <span className="text-[10px] font-serif bg-amber-200/80 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
                    Signature Details
                  </span>
                </div>

                {formData.theme === 'vivah_express' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                        <Train className="w-3.5 h-3.5 text-blue-700" />
                        <span>Train Name &amp; Number</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. BHARAT VIVAH EXPRESS #2027"
                        value={formData.trainName || ''}
                        onChange={(e) => setFormData({ ...formData, trainName: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                        Custom PNR Code
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2612-ANIDEB"
                        value={formData.trainPnr || ''}
                        onChange={(e) => setFormData({ ...formData, trainPnr: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif uppercase font-mono"
                      />
                    </div>
                  </div>
                )}

                {formData.theme === 'wedding_gazette' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                        <Newspaper className="w-3.5 h-3.5 text-stone-700" />
                        <span>Front-Page Main Headline</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. HISTORIC NUPTIAL ALLIANCE DECLARED; CITY BRACES FOR BIRIYANI!"
                        value={formData.newspaperHeadline || ''}
                        onChange={(e) => setFormData({ ...formData, newspaperHeadline: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                        Sub-Headline / Pull Quote
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Seven Sacred Pheras Scheduled Under Auspicious Planetary Alignment"
                        value={formData.newspaperSubhead || ''}
                        onChange={(e) => setFormData({ ...formData, newspaperSubhead: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                      />
                    </div>
                  </div>
                )}

                {formData.theme === 'bollywood_premiere' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                        <Film className="w-3.5 h-3.5 text-red-600" />
                        <span>Movie Scope Tagline</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 100% Certified Fresh on the Meter of Love"
                        value={formData.movieTagline || ''}
                        onChange={(e) => setFormData({ ...formData, movieTagline: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                        Director &amp; Production Credit
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Directed by Destiny • Produced by Two Loving Families"
                        value={formData.directorCredit || ''}
                        onChange={(e) => setFormData({ ...formData, directorCredit: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                      />
                    </div>
                  </div>
                )}

                {formData.theme === 'rangla_punjab' && (
                  <div>
                    <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                      <Music className="w-3.5 h-3.5 text-amber-600" />
                      <span>Celebration Slogan &amp; Truck Art</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chak De Phatte! Non-Stop Bhangra & Celebration!"
                      value={formData.punjabiSlogan || ''}
                      onChange={(e) => setFormData({ ...formData, punjabiSlogan: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                    />
                  </div>
                )}

                {(formData.theme === 'mithila' || formData.theme === 'pot_katha' || formData.theme === 'shola') && (
                  <div>
                    <label className="block text-xs font-serif text-stone-700 font-semibold mb-1 flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Regional Bhoj &amp; Banquet Specialties</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Traditional Macha-Bhaat, Chingri Malai & Basanti Pulao"
                      value={formData.bhojSpecialty || ''}
                      onChange={(e) => setFormData({ ...formData, bhojSpecialty: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-xs font-serif"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 5: Contact & WhatsApp Verification (Mandatory Lead Gate) */}
          <div className="pt-4 border-t border-stone-200">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Step 4: Where Should We Send Your Preview? *</span>
              </label>
              <span className="text-[10px] font-serif bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                Mandatory Verification
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                  Your Name (Host / Contact Person) *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  placeholder="e.g. Rahul Banerjee / Anita Roy"
                  value={formData.leadName || ''}
                  onChange={(e) => setFormData({ ...formData, leadName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                  Your WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  autoComplete="off"
                  pattern="[0-9]{10}"
                  placeholder="e.g. 9876543210 (10 digits)"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
                />
              </div>
            </div>

            <p className="text-[11px] font-serif text-stone-500 mt-2 flex items-center gap-1">
              <span>🔒</span>
              <span>Your private 24-hour preview and link activation code are registered to this number. 100% spam-free.</span>
            </p>
          </div>

          {/* Step 5: Optional UPI Shagun */}
          <div className="pt-4 border-t border-stone-200">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-serif uppercase tracking-widest text-[#8B181B] font-bold flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Step 5: Optional Digital Shagun UPI ID</span>
              </label>
              <span className="text-[11px] font-serif text-stone-500 italic">Optional</span>
            </div>

            <div>
              <label className="block text-xs font-serif text-stone-700 font-semibold mb-1">
                UPI ID (Google Pay / PhonePe / Paytm / BHIM)
              </label>
              <input
                type="text"
                placeholder="e.g. yourname@okhdfcbank"
                value={formData.upiId}
                onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#8B181B] focus:ring-1 focus:ring-[#8B181B] outline-none text-sm font-serif"
              />
              <span className="text-[10px] text-stone-500 font-serif">Leave blank to use sample Shagun E-Lifafa QR</span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full py-4 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-[#8B181B] via-[#A82025] to-[#8B181B] hover:opacity-95 text-[#F3E5AB] font-serif font-bold text-sm sm:text-base shadow-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-95 whitespace-nowrap"
            >
              <Sparkles className="w-5 h-5 text-[#F3E5AB] shrink-0" />
              <span>Generate My Free Live Preview Now</span>
              <ArrowRight className="w-5 h-5 text-[#D4AF37] shrink-0" />
            </button>
            <p className="text-center text-[11px] font-serif text-stone-500 mt-2">
              ⚡ Instant rendering • No credit card or registration required • 100% Free
            </p>
          </div>
        </form>

        {/* Value Trust Points */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-white/60 rounded-2xl border border-stone-200">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2 font-bold text-xs">
              ✓
            </div>
            <h5 className="font-serif font-bold text-xs text-[#2C1810]">See It On Your Phone</h5>
            <p className="text-[11px] font-serif text-stone-600 mt-0.5">
              Experience the envelope unseal with authentic cultural shehnai audio.
            </p>
          </div>

          <div className="p-4 bg-white/60 rounded-2xl border border-stone-200">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-2 font-bold text-xs">
              🔗
            </div>
            <h5 className="font-serif font-bold text-xs text-[#2C1810]">Shareable Preview Link</h5>
            <p className="text-[11px] font-serif text-stone-600 mt-0.5">
              Send the generated link to your fiancé or parents to get their instant feedback.
            </p>
          </div>

          <div className="p-4 bg-white/60 rounded-2xl border border-stone-200">
            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mx-auto mb-2 font-bold text-xs">
              ⚡
            </div>
            <h5 className="font-serif font-bold text-xs text-[#2C1810]">Activate for Guests</h5>
            <p className="text-[11px] font-serif text-stone-600 mt-0.5">
              Love it? WhatsApp our team to lock in your official link for ₹999 / ₹2,499.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
