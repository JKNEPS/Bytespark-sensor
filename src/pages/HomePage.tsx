import React from 'react';
import {
  ShieldCheck,
  Search,
  Sparkles,
  Volume2,
  Globe,
  ArrowRight,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Video,
  Mic,
  Award,
  BookOpen,
  Users
} from 'lucide-react';
import { Language, SampleClaim } from '../types';
import { LANGUAGES } from '../lib/languages';
import { SAMPLE_CLAIMS } from '../data/samples';
import { SampleClaimCard } from '../components/SampleClaimCard';

interface HomePageProps {
  onNavigate: (page: string) => void;
  selectedLang: Language;
  onSelectSampleClaim: (claim: SampleClaim) => void;
  voiceGuideEnabled: boolean;
  onToggleVoiceGuide: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  selectedLang,
  onSelectSampleClaim,
  voiceGuideEnabled,
  onToggleVoiceGuide,
}) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900/90 border-2 border-slate-800 rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>UNESCO Global Youth Hackathon 2026 • Media & Information Literacy</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Stop Fake News & AI Deepfakes in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Seconds</span>.
          </h1>

          {/* One Sentence Hero Description */}
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            {currentLangConfig.uiText.tagline}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('verify')}
              id="hero-check-now-btn"
              className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-3 transition-transform active:scale-95"
            >
              <ShieldCheck className="w-6 h-6" />
              <span>{currentLangConfig.uiText.checkNow}</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>

            <button
              onClick={onToggleVoiceGuide}
              id="hero-voice-guide-btn"
              className={`px-6 py-4 rounded-2xl border font-bold text-base flex items-center justify-center space-x-2.5 transition-colors ${
                voiceGuideEnabled
                  ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Volume2 className={`w-5 h-5 ${voiceGuideEnabled ? 'text-emerald-400 animate-bounce' : 'text-slate-400'}`} />
              <span>{voiceGuideEnabled ? 'Voice Assistant Active' : 'Enable Voice Guide'}</span>
            </button>
          </div>

          {/* Accessibility Quick Pills */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: <Mic className="w-4 h-4 text-amber-400" />, text: 'Voice Input Support' },
              { icon: <Globe className="w-4 h-4 text-emerald-400" />, text: 'English & Nepali' },
              { icon: <Search className="w-4 h-4 text-teal-400" />, text: 'Search Grounding' },
              { icon: <Sparkles className="w-4 h-4 text-indigo-400" />, text: 'AI Multimodal Check' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-xs font-semibold text-slate-300 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3 Simple Steps Preview */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-xs font-black uppercase tracking-widest text-emerald-400">HOW BYTESPARK SENSOR WORKS</h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Verification in 3 Simple Steps</h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Designed for non-literate users, elderly citizens, and researchers alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Step 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-black text-xl flex items-center justify-center">
              1
            </div>
            <h4 className="text-xl font-bold text-white flex items-center space-x-2">
              <Mic className="w-5 h-5 text-emerald-400" />
              <span>Submit Any Media</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Paste a link, upload an image/video, type a text claim, or simply <strong>speak aloud</strong> into your microphone in English or Nepali.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 font-black text-xl flex items-center justify-center">
              2
            </div>
            <h4 className="text-xl font-bold text-white flex items-center space-x-2">
              <Search className="w-5 h-5 text-teal-400" />
              <span>AI & Grounded Check</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Google Search grounding cross-references news against verified sources, while Gemini multimodal vision scans for AI deepfake artifacts.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-black text-xl flex items-center justify-center">
              3
            </div>
            <h4 className="text-xl font-bold text-white flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-indigo-400" />
              <span>Get Report & Listen</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Receive a color-coded verdict card with confidence percentage, checked sources, and plain-language spoken audio explanation.
            </p>
          </div>

        </div>
      </section>

      {/* Sample Claims Preset Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              <span>{currentLangConfig.uiText.trySample}</span>
            </h2>
            <p className="text-xs text-slate-400">
              Tap any example below to test the verification engine instantly with full report cards.
            </p>
          </div>
          <button
            onClick={() => onNavigate('verify')}
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
          >
            <span>Open Checker Tool</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAMPLE_CLAIMS.map((claim) => (
            <SampleClaimCard
              key={claim.id}
              claim={claim}
              selectedLang={selectedLang}
              onSelectSample={onSelectSampleClaim}
            />
          ))}
        </div>
      </section>

      {/* UNESCO Hackathon & MIL Callout */}
      <section className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>UNESCO Media & Information Literacy Theme</span>
          </div>
          <h3 className="text-2xl font-bold text-white">
            Built for Equitable Information Access & Universal Literacy
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Bytespark Sensor removes literacy barriers by combining speech recognition, spoken audio playback, universal visual symbols, and AI grounded fact-checking.
          </p>
        </div>
        <button
          onClick={() => onNavigate('about')}
          id="learn-about-bytespark-btn"
          className="px-6 py-3.5 bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold text-sm rounded-xl shrink-0 transition-transform active:scale-95"
        >
          About Team Bytespark
        </button>
      </section>

    </div>
  );
};
