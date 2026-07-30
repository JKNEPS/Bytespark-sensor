import React, { useEffect, useState } from 'react';
import { Volume2, Sparkles, VolumeX } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../lib/languages';
import { speakText, stopSpeech } from '../lib/speech';

interface VoiceGuidePromptProps {
  step: 'welcome' | 'micPrompt' | 'submitPrompt' | 'analyzingPrompt' | 'resultPrompt';
  selectedLang: Language;
  voiceGuideEnabled: boolean;
}

export const VoiceGuidePrompt: React.FC<VoiceGuidePromptProps> = ({
  step,
  selectedLang,
  voiceGuideEnabled,
}) => {
  const [speaking, setSpeaking] = useState<boolean>(false);
  const langConfig = LANGUAGES[selectedLang];
  const promptText = langConfig.voiceGuide[step];

  const handleSpeak = () => {
    setSpeaking(true);
    speakText(promptText, langConfig.speechCode, () => {
      setSpeaking(false);
    });
  };

  useEffect(() => {
    if (voiceGuideEnabled && promptText) {
      handleSpeak();
    } else {
      stopSpeech();
      setSpeaking(false);
    }
  }, [step, selectedLang, voiceGuideEnabled]);

  if (!voiceGuideEnabled) return null;

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-2 border-emerald-500/50 rounded-2xl p-4 sm:p-5 shadow-lg flex items-center justify-between gap-4 animate-fadeIn my-4">
      <div className="flex items-center space-x-3.5">
        <button
          onClick={handleSpeak}
          id="replay-voice-guide-btn"
          className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform shadow-md shadow-emerald-500/30"
          title="Tap to hear instruction spoken aloud"
        >
          <Volume2 className={`w-6 h-6 ${speaking ? 'animate-bounce' : ''}`} />
        </button>
        <div>
          <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Spoken Assistant ({langConfig.nativeName})</span>
          </div>
          <p className="text-sm sm:text-base font-semibold text-white leading-snug">
            "{promptText}"
          </p>
        </div>
      </div>

      <button
        onClick={handleSpeak}
        className="hidden sm:inline-flex px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold hover:bg-emerald-500/30 transition-colors whitespace-nowrap"
      >
        Re-play Voice 🔊
      </button>
    </div>
  );
};
