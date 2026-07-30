import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { Language, ClassroomExercise, VerdictType } from '../types';

interface ClassroomPageProps {
  selectedLang: Language;
  onNavigate: (page: string) => void;
}

export const ClassroomPage: React.FC<ClassroomPageProps> = ({ selectedLang, onNavigate }) => {
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState<number>(0);
  const [userVerdictSelection, setUserVerdictSelection] = useState<VerdictType | null>(null);
  const [exerciseSubmitted, setExerciseSubmitted] = useState<boolean>(false);
  const [classScore, setClassScore] = useState<number>(100);

  const exercises: ClassroomExercise[] = [
    {
      id: 'ex-1',
      title: 'Exercise 1: Identifying AI-Generated Hands & Lighting',
      topic: 'Visual AI Forensics & Diffusion Artifacts',
      difficulty: 'Beginner',
      claimText: 'Photograph claiming to show a 6-fingered futuristic robot working in a rural farm',
      correctVerdict: 'fake',
      hint: 'Look closely at finger count and background reflection symmetry on the metallic surfaces.',
      teacherNotes: 'Guide students to observe anatomical distortions in diffusion models (Flux/Midjourney v5). Point out how light sources clash across the horizon.',
    },
    {
      id: 'ex-2',
      title: 'Exercise 2: Checking Recycled Historical Media',
      topic: 'Out-of-Context Misinformation',
      difficulty: 'Intermediate',
      claimText: 'Viral post showing flooded airport tarmac alleged to be from yesterday’s tropical storm',
      correctVerdict: 'misleading',
      hint: 'Perform a reverse image search to see when this airport photograph was first published.',
      teacherNotes: 'Demonstrate reverse Google Search. Show how a 2017 flood in another country was recycled to trigger panic during a local weather event.',
    },
    {
      id: 'ex-3',
      title: 'Exercise 3: Official Health Department Press Releases',
      topic: 'Primary Source & Grounding Verification',
      difficulty: 'Advanced',
      claimText: 'Circular letter claiming official vaccination schedules updated for all public schools',
      correctVerdict: 'real',
      hint: 'Cross-reference the document against official health ministry domain press registries.',
      teacherNotes: 'Teach students to inspect domain suffixes (.gov, .org vs .net, .click) and look for seal verification numbers.',
    },
  ];

  const currentEx = exercises[selectedExerciseIndex];

  const handleSelectVerdict = (v: VerdictType) => {
    if (exerciseSubmitted) return;
    setUserVerdictSelection(v);
    setExerciseSubmitted(true);
    if (v === currentEx.correctVerdict) {
      setClassScore((prev) => prev + 50);
    }
  };

  const handleNextExercise = () => {
    setUserVerdictSelection(null);
    setExerciseSubmitted(false);
    setSelectedExerciseIndex((prev) => (prev + 1) % exercises.length);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-8">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold">
          <GraduationCap className="w-4 h-4 text-[#10B981]" />
          <span>UNESCO MIL Educational Curriculum</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Classroom & Teacher Verification Mode
        </h1>
        <p className="text-[#94A3B8] text-base max-w-xl mx-auto">
          Interactive group fact-checking exercises designed for schools, youth clubs, and media literacy workshops.
        </p>
      </div>

      {/* Classroom Exercise Container */}
      <div className="bg-[#141B2E] border-2 border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">
        
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#10B981]">
              EXERCISE {selectedExerciseIndex + 1} OF {exercises.length} • {currentEx.difficulty}
            </span>
            <h2 className="text-2xl font-black text-white">{currentEx.title}</h2>
            <div className="text-xs text-[#94A3B8] font-semibold">Topic: {currentEx.topic}</div>
          </div>

          <div className="bg-[#0B1220] px-4 py-2 rounded-2xl border border-slate-800 text-xs font-bold text-amber-400 flex items-center space-x-2">
            <Award className="w-4 h-4" />
            <span>Class Score: {classScore} Points</span>
          </div>
        </div>

        {/* Claim Card to Inspect */}
        <div className="bg-[#0B1220] p-6 rounded-2xl border border-slate-800 space-y-3">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Claim Subject for Verification:</span>
          <p className="text-lg font-bold text-white leading-relaxed">
            "{currentEx.claimText}"
          </p>
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 font-medium">
            💡 <strong>Hint for Class:</strong> {currentEx.hint}
          </div>
        </div>

        {/* Student Voting Buttons */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#94A3B8]">
            Cast Student / Group Verdict Vote:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { type: 'real', label: '✓ REAL', color: 'border-[#10B981]/60 hover:bg-[#10B981]/20 text-emerald-300' },
              { type: 'fake', label: '✕ FAKE', color: 'border-[#EF4444]/60 hover:bg-[#EF4444]/20 text-rose-300' },
              { type: 'misleading', label: '⚠ MISLEADING', color: 'border-[#F59E0B]/60 hover:bg-[#F59E0B]/20 text-amber-300' },
            ].map((btn) => (
              <button
                key={btn.type}
                disabled={exerciseSubmitted}
                onClick={() => handleSelectVerdict(btn.type as VerdictType)}
                className={`p-4 rounded-2xl border-2 bg-[#0B1220] font-black text-sm transition-all text-center ${btn.color} ${
                  userVerdictSelection === btn.type ? 'ring-2 ring-white scale-105' : ''
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results & Teacher Notes */}
        {exerciseSubmitted && (
          <div className="bg-[#0B1220] p-6 rounded-2xl border border-[#10B981]/40 space-y-4 animate-fadeIn">
            <div className="flex items-center space-x-3">
              {userVerdictSelection === currentEx.correctVerdict ? (
                <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-400" />
              )}
              <h4 className="text-lg font-bold text-white">
                {userVerdictSelection === currentEx.correctVerdict
                  ? 'Correct Analysis! +50 Points for the Class'
                  : `Incorrect. The correct verdict is ${currentEx.correctVerdict.toUpperCase()}.`}
              </h4>
            </div>

            <div className="p-4 bg-[#141B2E] rounded-xl border border-slate-800 space-y-2 text-xs text-[#94A3B8]">
              <h5 className="font-bold text-white flex items-center space-x-1.5">
                <BookOpen className="w-4 h-4 text-[#10B981]" />
                <span>Teacher & Discussion Notes:</span>
              </h5>
              <p className="leading-relaxed">{currentEx.teacherNotes}</p>
            </div>

            <button
              onClick={handleNextExercise}
              className="px-6 py-3 bg-[#10B981] text-[#0B1220] font-black text-xs rounded-xl flex items-center space-x-2 hover:bg-[#10B981]/90 transition-transform active:scale-95"
            >
              <span>Next Exercise</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
