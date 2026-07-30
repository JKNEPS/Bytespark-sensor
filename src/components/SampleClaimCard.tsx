import React from 'react';
import { SampleClaim, Language } from '../types';
import { LANGUAGES } from '../lib/languages';
import { Sparkles, ArrowRight, ShieldCheck, FileText, Image, Video, Mic } from 'lucide-react';

interface SampleClaimCardProps {
  claim: SampleClaim;
  selectedLang: Language;
  onSelectSample: (claim: SampleClaim) => void;
}

export const SampleClaimCard: React.FC<SampleClaimCardProps> = ({
  claim,
  selectedLang,
  onSelectSample,
}) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  const getIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="w-5 h-5 text-indigo-400" />;
      case 'video':
        return <Video className="w-5 h-5 text-rose-400" />;
      case 'voice':
        return <Mic className="w-5 h-5 text-amber-400" />;
      default:
        return <FileText className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div
      onClick={() => onSelectSample(claim)}
      id={`sample-claim-${claim.id}`}
      className="bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer group flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-slate-800 rounded-xl border border-slate-700 group-hover:bg-slate-700 transition-colors">
              {getIcon(claim.category)}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {claim.category}
            </span>
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-300">
            Sample Claim
          </span>
        </div>

        <h4 className="font-bold text-white text-base mb-2 group-hover:text-emerald-400 transition-colors leading-snug">
          {claim.title}
        </h4>

        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
          {claim.description}
        </p>
      </div>

      <div className="flex items-center justify-between text-xs font-bold text-emerald-400 border-t border-slate-800/80 pt-3 group-hover:translate-x-1 transition-transform">
        <span>Test This Claim Instant</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
};
