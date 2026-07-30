import React from 'react';
import { Shield, Sparkles, Volume2, VolumeX, Globe, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../lib/languages';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  selectedLang: Language;
  onSelectLang: (lang: Language) => void;
  voiceGuideEnabled: boolean;
  onToggleVoiceGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  selectedLang,
  onSelectLang,
  voiceGuideEnabled,
  onToggleVoiceGuide,
}) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  return (
    <header className="sticky top-0 z-50 bg-[#0B1220]/95 backdrop-blur-md border-b border-slate-800/80 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 text-left group focus:outline-none focus:ring-2 focus:ring-[#10B981] rounded-lg p-1"
            id="brand-logo-btn"
          >
            <div className="w-11 h-11 rounded-xl bg-[#10B981] p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0B1220] rounded-[10px] flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#10B981]" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-xl tracking-tight text-[#F1F5F9] group-hover:text-[#10B981] transition-colors font-heading">
                  Bytespark
                </span>
                <span className="font-semibold text-xl text-[#10B981] font-heading">Sensor</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] text-[#94A3B8] font-medium">
                <span className="text-amber-400 font-bold">UNESCO MIL 2026</span>
                <span>•</span>
                <span>Verification Engine</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
            {[
              { id: 'home', label: currentLangConfig.uiText.home },
              { id: 'verify', label: currentLangConfig.uiText.verify, highlight: true },
              { id: 'trends', label: 'Trends' },
              { id: 'community', label: 'Community & WhatsApp' },
              { id: 'classroom', label: 'Classroom Mode' },
              { id: 'how-it-works', label: currentLangConfig.uiText.howItWorks },
              { id: 'about', label: currentLangConfig.uiText.about },
            ].map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 flex items-center space-x-1 ${
                    isActive
                      ? item.highlight
                        ? 'bg-[#10B981] text-[#0B1220] shadow-md shadow-[#10B981]/20'
                        : 'bg-slate-800 text-[#10B981] border border-slate-700'
                      : item.highlight
                      ? 'bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 border border-[#10B981]/30'
                      : 'text-[#94A3B8] hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  {item.highlight && <Sparkles className="w-3.5 h-3.5 text-emerald-300" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Controls: Voice Guide + Language Selector */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Voice Guide Toggle Button */}
            <button
              onClick={onToggleVoiceGuide}
              id="voice-guide-toggle-btn"
              title={voiceGuideEnabled ? 'Disable Voice Guidance' : 'Enable Spoken Voice Instructions'}
              className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                voiceGuideEnabled
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50 shadow-sm animate-pulse'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {voiceGuideEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-bounce" />
                  <span className="hidden sm:inline font-semibold">{currentLangConfig.uiText.voiceAssistantActive}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  <span className="hidden sm:inline">Voice Guide</span>
                </>
              )}
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative flex items-center bg-slate-800 border border-slate-700 rounded-xl px-2 py-1.5 focus-within:ring-2 focus-within:ring-emerald-500">
              <Globe className="w-4 h-4 text-slate-400 ml-1 mr-1" />
              <select
                value={selectedLang}
                onChange={(e) => onSelectLang(e.target.value as Language)}
                id="language-selector"
                className="bg-transparent text-xs sm:text-sm font-semibold text-slate-200 focus:outline-none cursor-pointer pr-1"
              >
                {Object.values(LANGUAGES).map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                    {lang.flag} {lang.nativeName} ({lang.label})
                  </option>
                ))}
              </select>
            </div>

          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-around border-t border-slate-800 py-2.5 overflow-x-auto gap-1">
          {[
            { id: 'home', label: currentLangConfig.uiText.home },
            { id: 'verify', label: currentLangConfig.uiText.verify, highlight: true },
            { id: 'trends', label: 'Trends' },
            { id: 'community', label: 'WhatsApp / Hub' },
            { id: 'classroom', label: 'Classroom' },
            { id: 'how-it-works', label: currentLangConfig.uiText.howItWorks },
            { id: 'about', label: currentLangConfig.uiText.about },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              id={`mobile-nav-${item.id}`}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                currentPage === item.id
                  ? item.highlight
                    ? 'bg-[#10B981] text-[#0B1220]'
                    : 'bg-slate-800 text-[#10B981]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
