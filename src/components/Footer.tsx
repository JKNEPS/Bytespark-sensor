import React from 'react';
import { Shield, Sparkles, Award, AlertTriangle, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../lib/languages';

interface FooterProps {
  onNavigate: (page: string) => void;
  selectedLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, selectedLang }) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  return (
    <footer className="bg-[#0B1220] text-[#94A3B8] border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-[#10B981] flex items-center justify-center text-[#0B1220] font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-[#F1F5F9] tracking-tight font-heading">
                Bytespark <span className="text-[#10B981] font-semibold">Sensor</span>
              </span>
            </div>
            
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-md">
              A universal media & information literacy verification engine designed for people of all education and literacy levels. Developed by <strong className="text-[#10B981]">Team Bytespark</strong>.
            </p>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 text-emerald-300 text-xs font-semibold">
              <Award className="w-4 h-4 text-[#10B981]" />
              <span>UNESCO Global Youth Hackathon 2026 • Media & Information Literacy</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors">
                  {currentLangConfig.uiText.home}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-emerald-400 font-semibold text-emerald-400 transition-colors">
                  {currentLangConfig.uiText.verify}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('trends')} className="hover:text-emerald-400 transition-colors">
                  Trends Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('community')} className="hover:text-emerald-400 transition-colors">
                  WhatsApp & Community Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('classroom')} className="hover:text-emerald-400 transition-colors">
                  Classroom Mode
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-emerald-400 transition-colors">
                  {currentLangConfig.uiText.howItWorks}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-emerald-400 transition-colors">
                  {currentLangConfig.uiText.about}
                </button>
              </li>
            </ul>
          </div>

          {/* UNESCO & MIL Reference */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.unesco.org/en/media-information-literacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>UNESCO MIL Framework</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://toolbox.google.com/factcheck/explorer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>Google Fact Check Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.poynter.org/ifcn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors"
                >
                  <span>IFCN Code of Principles</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer Banner */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-8">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="text-xs text-slate-300 leading-relaxed">
            <strong className="text-amber-300 font-semibold">Important Disclaimer: </strong>
            {currentLangConfig.uiText.disclaimer}
          </div>
        </div>

        {/* Copyright Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          <div>
            © 2026 <span className="text-slate-300 font-semibold">Team Bytespark</span>. Built for UNESCO Global Youth Hackathon 2026.
          </div>
          <div className="mt-2 sm:mt-0 flex items-center space-x-4">
            <span>Accessible Design for All Literacy Levels</span>
            <span>•</span>
            <span>Multilingual & Multimodal</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
