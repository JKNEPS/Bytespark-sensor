import React from 'react';
import { Shield, Award, Users, Heart, Globe, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../lib/languages';

interface AboutPageProps {
  selectedLang: Language;
}

export const AboutPage: React.FC<AboutPageProps> = ({ selectedLang }) => {
  const currentLangConfig = LANGUAGES[selectedLang];

  const teamMembers = [
    {
      name: 'Jenish Sapkota',
      role: 'Lead AI Engineer & Full-Stack Architect',
      bio: 'Specializes in multimodal model grounding, speech integration, and low-latency inference systems.',
      initials: 'JS',
      color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    },
    {
      name: 'Team Bytespark UX Lab',
      role: 'Accessibility & MIL Research Specialist',
      bio: 'Focused on non-literate UI design, voice-guided interfaces, and digital inclusion for rural & elderly citizens.',
      initials: 'BS',
      color: 'bg-teal-500/20 text-teal-400 border-teal-500/40',
    },
    {
      name: 'Media Literacy Advisory',
      role: 'Fact-Checking & Content Verification',
      bio: 'Ensuring verification algorithms adhere strictly to IFCN fact-checking guidelines and UNESCO MIL principles.',
      initials: 'ML',
      color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      
      {/* Page Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>UNESCO Global Youth Hackathon 2026 Project</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          About Team Bytespark
        </h1>
        <p className="text-slate-300 text-base max-w-xl mx-auto">
          Empowering everyone—regardless of education or literacy level—with instant, plain-language truth verification.
        </p>
      </div>

      {/* Mission Card */}
      <section className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 sm:p-10 space-y-6 relative overflow-hidden">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Our Core Mission</h2>
            <span className="text-xs text-emerald-400 font-semibold">Media & Information Literacy Theme</span>
          </div>
        </div>

        <div className="space-y-4 text-slate-200 text-sm leading-relaxed font-normal">
          <p>
            In an era where AI deepfakes and viral misinformation spread faster than facts, millions of citizens around the world remain vulnerable—especially elderly individuals, low-vision users, and non-literate populations who cannot easily read complex technical fact-checks.
          </p>
          <p>
            <strong>Bytespark Sensor</strong> was created for the <strong className="text-emerald-400">UNESCO Global Youth Hackathon 2026</strong> to break down these literacy barriers. By combining voice speech recognition, native language audio playback (English, Nepali, Spanish, Hindi, French), large visual symbols, and Google Search grounded AI, we ensure that <em>anyone</em> can check if a claim or image is real or fake in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {[
            { title: 'Universal Accessibility', desc: 'Voice input and spoken audio for non-literate users' },
            { title: 'Search Grounded', desc: 'Live cross-checking against official news & databases' },
            { title: 'Multilingual Support', desc: 'English, Nepali, Spanish, Hindi, French and more' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-1" />
              <h4 className="text-sm font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Bios Section */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Users className="w-6 h-6 text-emerald-400" />
            <span>Meet Team Bytespark</span>
          </h2>
          <p className="text-xs text-slate-400">The creators behind Bytespark Sensor.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-3xl p-6 space-y-4 transition-colors"
            >
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center font-black text-xl ${member.color}`}>
                {member.initials}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <div className="text-xs font-semibold text-emerald-400">{member.role}</div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
