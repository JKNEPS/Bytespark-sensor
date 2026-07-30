import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  XCircle,
  AlertTriangle,
  HelpCircle,
  Volume2,
  Square,
  ExternalLink,
  Search,
  CheckCircle2,
  Cpu,
  Share2,
  RotateCcw,
  Sparkles,
  Award,
  BookOpen,
  Check,
  Building2
} from 'lucide-react';
import { VerificationResult, Language, OutputMode } from '../types';
import { LANGUAGES } from '../lib/languages';
import { speakText, stopSpeech } from '../lib/speech';

interface ReportCardProps {
  result: VerificationResult;
  selectedLang: Language;
  outputMode: OutputMode;
  onReset?: () => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  result,
  selectedLang,
  outputMode,
  onReset,
}) => {
  const currentLangConfig = LANGUAGES[selectedLang];
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [explanationMode, setExplanationMode] = useState<'standard' | 'eli5'>('standard');
  
  // Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [userScore, setUserScore] = useState<number>(() => {
    return parseInt(localStorage.getItem('bytespark_mil_score') || '150', 10);
  });

  // Auto-play audio if outputMode is 'voice' or 'both'
  useEffect(() => {
    if (outputMode === 'voice' || outputMode === 'both') {
      handlePlayAudio();
    }
    return () => {
      stopSpeech();
    };
  }, [result, outputMode, selectedLang]);

  const handlePlayAudio = () => {
    const speechText = explanationMode === 'eli5' && result.eli5Explanation 
      ? result.eli5Explanation 
      : (result.audioText || result.summary);
    setIsPlayingAudio(true);
    speakText(speechText, currentLangConfig.speechCode, () => {
      setIsPlayingAudio(false);
    });
  };

  const handleStopAudio = () => {
    stopSpeech();
    setIsPlayingAudio(false);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `[Bytespark Sensor Verification]\nClaim: ${result.claimContent}\nVerdict: ${result.verdictTitle}\nConfidence: ${result.confidenceScore}%\nSummary: ${result.summary}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleQuizSubmit = (optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizOption(optionIdx);
    setQuizSubmitted(true);
    
    if (result.quizQuestion && optionIdx === result.quizQuestion.correctIndex) {
      const newScore = userScore + 50;
      setUserScore(newScore);
      localStorage.setItem('bytespark_mil_score', newScore.toString());
    }
  };

  const getVerdictStyle = (verdict: string) => {
    switch (verdict) {
      case 'real':
        return {
          bg: 'bg-[#10B981]/10 border-[#10B981]/50 text-emerald-300',
          badgeBg: 'bg-[#10B981] text-[#0B1220]',
          shapeLabel: '✓ REAL (CONFIRMED)',
          icon: <ShieldCheck className="w-8 h-8 text-[#10B981]" />,
          title: currentLangConfig.uiText.verdictReal,
          barColor: 'bg-[#10B981]',
        };
      case 'fake':
        return {
          bg: 'bg-[#EF4444]/10 border-[#EF4444]/50 text-rose-300',
          badgeBg: 'bg-[#EF4444] text-white',
          shapeLabel: '✕ FAKE (DEEPFAKE / FABRICATED)',
          icon: <XCircle className="w-8 h-8 text-[#EF4444]" />,
          title: currentLangConfig.uiText.verdictFake,
          barColor: 'bg-[#EF4444]',
        };
      case 'misleading':
        return {
          bg: 'bg-[#F59E0B]/10 border-[#F59E0B]/50 text-amber-300',
          badgeBg: 'bg-[#F59E0B] text-[#0B1220]',
          shapeLabel: '⚠ MISLEADING (OUT OF CONTEXT)',
          icon: <AlertTriangle className="w-8 h-8 text-[#F59E0B]" />,
          title: currentLangConfig.uiText.verdictMisleading,
          barColor: 'bg-[#F59E0B]',
        };
      default:
        return {
          bg: 'bg-slate-900 border-slate-700 text-slate-300',
          badgeBg: 'bg-[#F59E0B] text-[#0B1220]',
          shapeLabel: '? UNVERIFIED (INSUFFICIENT EVIDENCE)',
          icon: <HelpCircle className="w-8 h-8 text-amber-400" />,
          title: currentLangConfig.uiText.verdictUnverified,
          barColor: 'bg-[#F59E0B]',
        };
    }
  };

  const style = getVerdictStyle(result.verdict);

  return (
    <div className="bg-[#141B2E] border-2 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden transition-all animate-fadeIn">
      
      {/* Top Header & Audio Speaker Control */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
            <span>VERIFICATION REPORT CARD</span>
            <span>•</span>
            <span className="text-[#10B981]">{result.claimType.toUpperCase()} CLAIM</span>
          </div>
          <h3 className="text-lg font-bold text-[#F1F5F9] line-clamp-2">
            "{result.claimContent}"
          </h3>
        </div>

        {/* Audio Button & Share */}
        <div className="flex items-center space-x-2 shrink-0">
          {isPlayingAudio ? (
            <button
              onClick={handleStopAudio}
              className="flex items-center space-x-2 bg-rose-500/20 text-rose-400 border border-rose-500/40 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-rose-500/30 transition-colors"
              id="stop-audio-btn"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>{currentLangConfig.uiText.stopAudio}</span>
            </button>
          ) : (
            <button
              onClick={handlePlayAudio}
              className="flex items-center space-x-2 bg-[#10B981] text-[#0B1220] hover:bg-[#10B981]/90 px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-[#10B981]/20 transition-transform active:scale-95"
              id="play-audio-btn"
            >
              <Volume2 className="w-4 h-4 animate-pulse" />
              <span>{currentLangConfig.uiText.listenToResult}</span>
            </button>
          )}

          <button
            onClick={handleShare}
            className="p-2 bg-[#0B1220] text-[#94A3B8] hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
            title="Share or Copy Result"
            id="share-report-btn"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {copied && (
        <div className="bg-[#10B981]/20 text-emerald-300 text-xs px-3 py-1.5 rounded-lg border border-[#10B981]/30 text-center font-medium">
          Report card summary copied to clipboard!
        </div>
      )}

      {/* Main Verdict & Color-blind Safe Shape Indicator */}
      <div className={`p-6 rounded-2xl border ${style.bg} flex flex-col md:flex-row items-center justify-between gap-6`}>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-[#0B1220]/80 rounded-2xl border border-white/10 shrink-0">
            {style.icon}
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-1">
              {/* Shape Icon + Color-blind Safe Pill */}
              <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${style.badgeBg}`}>
                <span>{style.shapeLabel}</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
              {result.verdictTitle || style.title}
            </h2>
          </div>
        </div>

        {/* Confidence Gauge */}
        <div className="w-full md:w-56 bg-[#0B1220]/90 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center shrink-0">
          <div className="flex items-baseline space-x-1 mb-1">
            <span className="text-3xl font-black text-white">{result.confidenceScore}%</span>
            <span className="text-xs text-[#94A3B8] font-semibold">{currentLangConfig.uiText.confidenceLabel}</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${style.barColor} transition-all duration-1000`}
              style={{ width: `${result.confidenceScore}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Explanation Mode Switcher: Standard vs ELI5 (Explain Like I'm New) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-[#10B981]" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Explanation Mode</span>
          </div>

          <div className="flex items-center bg-[#0B1220] p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setExplanationMode('standard')}
              className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                explanationMode === 'standard' ? 'bg-[#10B981] text-[#0B1220]' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Standard Report
            </button>
            <button
              onClick={() => setExplanationMode('eli5')}
              className={`px-3 py-1 rounded-lg font-bold flex items-center space-x-1 transition-colors ${
                explanationMode === 'eli5' ? 'bg-amber-500 text-[#0B1220]' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explain Like I'm New</span>
            </button>
          </div>
        </div>

        {/* Dynamic Explanation Panel */}
        {explanationMode === 'standard' ? (
          <div className="bg-[#0B1220]/80 p-5 rounded-2xl border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-[#10B981] flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{currentLangConfig.uiText.whyLabel}</span>
            </h4>
            <p className="text-[#F1F5F9] text-base leading-relaxed">
              {result.summary}
            </p>
          </div>
        ) : (
          <div className="bg-amber-500/10 p-5 rounded-2xl border border-amber-500/30 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Simple Everyday Analogy (ELI5 Mode)</span>
            </h4>
            <p className="text-amber-100 text-base leading-relaxed">
              {result.eli5Explanation || 'Imagine looking at a painting where someone added a cut-out drawing. Our AI looks for tiny digital seams and mismatched patterns to tell if something was altered.'}
            </p>
          </div>
        )}
      </div>

      {/* How We Checked This */}
      <div className="bg-[#0B1220]/80 p-5 rounded-2xl border border-slate-800 space-y-2">
        <h4 className="text-sm font-bold text-teal-400 flex items-center space-x-2">
          <Search className="w-4 h-4" />
          <span>{currentLangConfig.uiText.howCheckedLabel}</span>
        </h4>
        <p className="text-[#94A3B8] text-sm leading-relaxed">
          {result.howWeChecked}
        </p>
      </div>

      {/* Source Credibility Breakdown */}
      {result.sourceCredibility && result.sourceCredibility.length > 0 && (
        <div className="bg-[#0B1220]/80 p-5 rounded-2xl border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-white flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-[#10B981]" />
            <span>Outlet & Source Credibility Score</span>
          </h4>
          <div className="space-y-2">
            {result.sourceCredibility.map((sc, idx) => (
              <div key={idx} className="p-3 bg-[#141B2E] rounded-xl border border-slate-800 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white">{sc.sourceName}</span>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                      sc.rating === 'reliable' ? 'bg-[#10B981]/20 text-[#10B981]' :
                      sc.rating === 'mixed' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {sc.rating} ({sc.trustScore}% Trust)
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">{sc.reasoning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detected AI / Visual Artifacts */}
      {result.detectedArtifacts && result.detectedArtifacts.length > 0 && (
        <div className="bg-[#0B1220]/80 p-5 rounded-2xl border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-amber-400 flex items-center space-x-2">
            <Cpu className="w-4 h-4" />
            <span>{currentLangConfig.uiText.artifactsLabel}</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.detectedArtifacts.map((artifact, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-medium"
              >
                ⚠️ {artifact}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Grounded Sources */}
      {result.sourcesChecked && result.sourcesChecked.length > 0 && (
        <div className="bg-[#0B1220]/80 p-5 rounded-2xl border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-300 flex items-center space-x-2">
            <ExternalLink className="w-4 h-4 text-[#10B981]" />
            <span>{currentLangConfig.uiText.sourcesLabel}</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {result.sourcesChecked.map((src, idx) => (
              <a
                key={idx}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#141B2E] hover:bg-slate-800 border border-slate-800 hover:border-[#10B981]/50 rounded-xl text-xs font-semibold text-slate-200 flex items-center justify-between group transition-colors"
              >
                <span className="truncate pr-2 group-hover:text-[#10B981] transition-colors">
                  {src.title}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#10B981] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* MIL Literacy Mini-Quiz & Badge Challenge */}
      {result.quizQuestion && (
        <div className="bg-gradient-to-r from-indigo-950/60 to-slate-900 p-6 rounded-2xl border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <h4 className="text-sm font-bold text-white">MIL Media Literacy Mini-Quiz</h4>
            </div>
            <span className="text-xs text-indigo-300 font-semibold bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
              🏆 Total MIL Score: {userScore} XP
            </span>
          </div>

          <p className="text-sm text-slate-200 font-medium">
            {result.quizQuestion.question}
          </p>

          <div className="space-y-2">
            {result.quizQuestion.options.map((option, idx) => {
              const isSelected = selectedQuizOption === idx;
              const isCorrect = idx === result.quizQuestion?.correctIndex;

              let btnStyle = 'bg-[#0B1220] hover:bg-slate-800 text-slate-300 border-slate-800';
              if (quizSubmitted) {
                if (isCorrect) {
                  btnStyle = 'bg-[#10B981]/20 text-emerald-300 border-[#10B981]/60';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-500/20 text-rose-300 border-rose-500/60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={quizSubmitted}
                  onClick={() => handleQuizSubmit(idx)}
                  className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors ${btnStyle}`}
                >
                  <span>{option}</span>
                  {quizSubmitted && isCorrect && <Check className="w-4 h-4 text-[#10B981]" />}
                </button>
              );
            })}
          </div>

          {quizSubmitted && (
            <div className="p-3 bg-indigo-950/80 rounded-xl border border-indigo-500/40 text-xs text-indigo-200 space-y-1">
              <p className="font-bold">
                {selectedQuizOption === result.quizQuestion.correctIndex ? '🎉 Correct! +50 MIL Literacy XP Awarded.' : '💡 Educational Tip:'}
              </p>
              <p>{result.quizQuestion.explanation}</p>
            </div>
          )}
        </div>
      )}

      {/* Check Another Button */}
      {onReset && (
        <div className="pt-2 text-center">
          <button
            onClick={onReset}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-[#0B1220] hover:bg-slate-800 text-white font-bold text-sm transition-colors border border-slate-700"
            id="check-another-claim-btn"
          >
            <RotateCcw className="w-4 h-4 text-[#10B981]" />
            <span>Verify Another Item</span>
          </button>
        </div>
      )}

    </div>
  );
};

