import React from 'react';
import {
  Search,
  Cpu,
  Layers,
  BookOpen,
  CheckCircle2,
  Shield,
  HelpCircle,
  FileCheck,
  Award
} from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../lib/languages';

interface HowItWorksPageProps {
  selectedLang: Language;
  onNavigate: (page: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ selectedLang, onNavigate }) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>Plain Language Verification Methodology</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          How Bytespark Sensor Detects Disinformation
        </h1>
        <p className="text-slate-300 text-base max-w-xl mx-auto">
          We combine real-time search grounding, neural AI forensic detectors, and reverse-context checks to evaluate truthfulness transparently.
        </p>
      </div>

      {/* 3 Pillars of Detection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Pillar 1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-emerald-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">1. Google Search Grounding</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            For text claims and news URLs, our engine queries live search indexes, certified fact-checking databases (IFCN), and reputable global news networks to verify claims against primary records.
          </p>
          <div className="text-xs font-semibold text-emerald-400 flex items-center space-x-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Provides direct clickable source citations</span>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-teal-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">2. AI Visual Forensics</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            For images and videos, Gemini multimodal vision inspects pixel lighting, specular highlights, facial symmetry, finger/hand proportions, and diffusion model generator signatures.
          </p>
          <div className="text-xs font-semibold text-teal-400 flex items-center space-x-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Identifies Midjourney, DALL-E, & Flux artifacts</span>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-indigo-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">3. Reverse Context Check</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Many fake posts recycle real historical images with misleading headlines. We match media against past publications to detect out-of-context manipulation.
          </p>
          <div className="text-xs font-semibold text-indigo-400 flex items-center space-x-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Flags recycled media from prior events</span>
          </div>
        </div>

      </div>

      {/* Media & Information Literacy (MIL) Guide */}
      <section className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/30 text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">UNESCO 5-Step MIL Verification Guide</h2>
            <p className="text-xs text-slate-400">Essential questions every citizen should ask before sharing online content.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              num: '01',
              title: 'Who created this information?',
              desc: 'Is it an accredited news organization, a verified agency, or an anonymous social media profile?',
            },
            {
              num: '02',
              title: 'What is the primary evidence?',
              desc: 'Does the post link to official documentation, peer-reviewed data, or primary footage?',
            },
            {
              num: '03',
              title: 'Does it provoke extreme emotion?',
              desc: 'Fake news often uses sensationalist headlines (fear, rage, shock) to trigger fast sharing.',
            },
            {
              num: '04',
              title: 'Are hands & text distorted in photos?',
              desc: 'Look closely at background letters, reflection angles, and human fingers for AI generation clues.',
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-xs font-black text-emerald-400 tracking-wider">STEP {item.num}</span>
              <h4 className="text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 text-center">
          <button
            onClick={() => onNavigate('verify')}
            className="px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/20 transition-transform active:scale-95"
          >
            Try Bytespark Sensor Checker Tool Now
          </button>
        </div>
      </section>

    </div>
  );
};
