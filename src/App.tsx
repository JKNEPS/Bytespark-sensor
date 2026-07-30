import React, { useState } from 'react';
import { Language, SampleClaim } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChatbotWidget } from './components/ChatbotWidget';
import { HomePage } from './pages/HomePage';
import { VerifyPage } from './pages/VerifyPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { AboutPage } from './pages/AboutPage';
import { TrendsPage } from './pages/TrendsPage';
import { CommunityPage } from './pages/CommunityPage';
import { ClassroomPage } from './pages/ClassroomPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedLang, setSelectedLang] = useState<Language>('en');
  const [voiceGuideEnabled, setVoiceGuideEnabled] = useState<boolean>(false);
  const [selectedSampleClaim, setSelectedSampleClaim] = useState<SampleClaim | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSampleClaim = (claim: SampleClaim) => {
    setSelectedSampleClaim(claim);
    setCurrentPage('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleVoiceGuide = () => {
    setVoiceGuideEnabled((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#F1F5F9] font-sans selection:bg-[#10B981] selection:text-[#0B1220] flex flex-col justify-between">
      
      {/* Persistent Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        selectedLang={selectedLang}
        onSelectLang={setSelectedLang}
        voiceGuideEnabled={voiceGuideEnabled}
        onToggleVoiceGuide={handleToggleVoiceGuide}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            selectedLang={selectedLang}
            onSelectSampleClaim={handleSelectSampleClaim}
            voiceGuideEnabled={voiceGuideEnabled}
            onToggleVoiceGuide={handleToggleVoiceGuide}
          />
        )}

        {currentPage === 'verify' && (
          <VerifyPage
            selectedLang={selectedLang}
            onSelectLang={setSelectedLang}
            voiceGuideEnabled={voiceGuideEnabled}
            initialClaim={selectedSampleClaim}
          />
        )}

        {currentPage === 'trends' && (
          <TrendsPage
            selectedLang={selectedLang}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'community' && (
          <CommunityPage
            selectedLang={selectedLang}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'classroom' && (
          <ClassroomPage
            selectedLang={selectedLang}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'how-it-works' && (
          <HowItWorksPage
            selectedLang={selectedLang}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage selectedLang={selectedLang} />
        )}
      </main>

      {/* Persistent Footer */}
      <Footer
        onNavigate={handleNavigate}
        selectedLang={selectedLang}
      />

      {/* AI Fact Assistant Chatbot */}
      <ChatbotWidget selectedLang={selectedLang} />

    </div>
  );
}
