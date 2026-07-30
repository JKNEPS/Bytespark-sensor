export type InputType = 'link' | 'image' | 'video' | 'text' | 'voice';

export type Language = 'en' | 'ne' | 'es' | 'hi' | 'fr';

export type OutputMode = 'text' | 'voice' | 'both';

export type VerdictType = 'real' | 'fake' | 'misleading' | 'unverified';

export type CredibilityRating = 'reliable' | 'mixed' | 'unreliable';

export interface SourceCredibility {
  sourceName: string;
  domain?: string;
  rating: CredibilityRating;
  trustScore: number; // 0 - 100
  reasoning: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  badgeEarned?: string;
}

export interface SourceChecked {
  title: string;
  url: string;
  snippet?: string;
  credibility?: SourceCredibility;
}

export interface VerificationResult {
  id: string;
  timestamp: string;
  claimType: InputType;
  claimContent: string;
  mediaPreviewUrl?: string;
  verdict: VerdictType;
  verdictTitle: string;
  confidenceScore: number; // 0 - 100
  summary: string;
  eli5Explanation?: string; // "Explain Like I'm New to This" simplified analogy
  howWeChecked: string;
  sourcesChecked: SourceChecked[];
  sourceCredibility?: SourceCredibility[];
  detectedArtifacts?: string[];
  language: Language;
  audioText: string;
  quizQuestion?: QuizQuestion;
}

export interface TrendingClaim {
  id: string;
  claim: string;
  verdict: VerdictType;
  category: InputType;
  location: string;
  timestamp: string;
  verifyCount: number;
  viralRiskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  summary: string;
}

export interface CommunityVerifier {
  id: string;
  name: string;
  role: string;
  region: string;
  verifiedBadge: boolean;
  totalHelpCount: number;
  organization: string;
  avatarInitials: string;
}

export interface ClassroomExercise {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  claimText: string;
  correctVerdict: VerdictType;
  mediaUrl?: string;
  teacherNotes: string;
  hint: string;
}

export interface LanguageConfig {
  code: Language;
  label: string;
  nativeName: string;
  flag: string;
  speechCode: string; // e.g. 'en-US', 'ne-NP', 'es-ES', 'hi-IN', 'fr-FR'
  voiceGuide: {
    welcome: string;
    micPrompt: string;
    submitPrompt: string;
    analyzingPrompt: string;
    resultPrompt: string;
  };
  uiText: {
    home: string;
    verify: string;
    about: string;
    howItWorks: string;
    checkNow: string;
    tagline: string;
    selectInputMethod: string;
    selectLanguage: string;
    selectOutputMode: string;
    outputModeText: string;
    outputModeVoice: string;
    outputModeBoth: string;
    voiceAssistantActive: string;
    listenToResult: string;
    stopAudio: string;
    analyzing: string;
    analyzingSubtitle: string;
    verdictReal: string;
    verdictFake: string;
    verdictMisleading: string;
    verdictUnverified: string;
    confidenceLabel: string;
    whyLabel: string;
    howCheckedLabel: string;
    sourcesLabel: string;
    artifactsLabel: string;
    trySample: string;
    disclaimer: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  imageDataUrl?: string;
  sources?: { title: string; url: string }[];
  isSearchingWeb?: boolean;
}

export interface SampleClaim {
  id: string;
  title: string;
  category: InputType;
  description: string;
  content: string;
  mediaUrl?: string;
  presetResult?: Partial<VerificationResult>;
}
