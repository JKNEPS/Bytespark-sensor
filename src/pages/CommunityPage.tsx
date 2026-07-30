import React, { useState } from 'react';
import {
  MessageSquare,
  QrCode,
  Users,
  WifiOff,
  Send,
  CheckCircle2,
  Shield,
  Download,
  PhoneCall,
  UserCheck,
  Check,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { Language, CommunityVerifier } from '../types';

interface CommunityPageProps {
  selectedLang: Language;
  onNavigate: (page: string) => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({ selectedLang, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'qr' | 'helpers' | 'offline'>('whatsapp');
  
  // WhatsApp Simulator State
  const [waInput, setWaInput] = useState<string>('Forwarded many times: Emergency notice! Government distributing free $500 solar vouchers to all households via http://free-solar-bonus.net');
  const [waChat, setWaChat] = useState<Array<{ sender: 'user' | 'bot'; text: string; verdict?: string }>>([
    { sender: 'bot', text: '👋 Hello! I am Bytespark Sensor WhatsApp Bot. Forward any text, link, photo, or audio note to verify its authenticity instantly.' },
  ]);
  const [isWaLoading, setIsWaLoading] = useState<boolean>(false);

  // Community Verifiers List
  const [verifiers, setVerifiers] = useState<CommunityVerifier[]>([
    {
      id: 'v-1',
      name: 'Dr. Ram Shrestha',
      role: 'Community Health Officer & Educator',
      region: 'Kathmandu District, Nepal',
      verifiedBadge: true,
      totalHelpCount: 340,
      organization: 'Nepal Health Literacy Network',
      avatarInitials: 'RS',
    },
    {
      id: 'v-2',
      name: 'Maria Santos',
      role: 'High School ICT & Media Teacher',
      region: 'Manila, Philippines',
      verifiedBadge: true,
      totalHelpCount: 512,
      organization: 'UNESCO Teachers Alliance',
      avatarInitials: 'MS',
    },
    {
      id: 'v-3',
      name: 'Grace Adhiambo',
      role: 'Rural Community Radio Host',
      region: 'Kisumu, Kenya',
      verifiedBadge: true,
      totalHelpCount: 289,
      organization: 'Grassroots Information Network',
      avatarInitials: 'GA',
    },
  ]);

  const [registerModalOpen, setRegisterModalOpen] = useState<boolean>(false);
  const [regName, setRegName] = useState<string>('');
  const [regRole, setRegRole] = useState<string>('');
  const [regRegion, setRegRegion] = useState<string>('');
  const [regSuccess, setRegSuccess] = useState<boolean>(false);

  const handleSendWaMessage = () => {
    if (!waInput.trim() || isWaLoading) return;

    const userMsg = waInput;
    setWaChat((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setWaInput('');
    setIsWaLoading(true);

    setTimeout(() => {
      setWaChat((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `🔍 [BYTESPARK VERIFICATION REPORT CARD]\n\nVerdict: ✕ FAKE / PHISHING SCAM\nConfidence: 96%\n\nWhy: The domain 'free-solar-bonus.net' was created 3 days ago and is not associated with any official energy department. Official vouchers are only announced on government portal domains (.gov).\n\n💡 Tip: Do not click the link or forward to family groups!`,
          verdict: 'fake',
        },
      ]);
      setIsWaLoading(false);
    }, 1200);
  };

  const handleRegisterVerifier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regRole) return;

    const newVerifier: CommunityVerifier = {
      id: 'v-' + Date.now(),
      name: regName,
      role: regRole,
      region: regRegion || 'Global Network',
      verifiedBadge: true,
      totalHelpCount: 1,
      organization: 'Verified Community Helper',
      avatarInitials: regName.slice(0, 2).toUpperCase(),
    };

    setVerifiers((prev) => [newVerifier, ...prev]);
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setRegisterModalOpen(false);
      setRegName('');
      setRegRole('');
      setRegRegion('');
    }, 1800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold">
          <Users className="w-4 h-4 text-[#10B981]" />
          <span>Universal Access & Grassroots Inclusion</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Community & Offline Access Hub
        </h1>
        <p className="text-[#94A3B8] text-base max-w-2xl mx-auto">
          Enabling non-smartphone users, rural citizens, and educators to verify content via WhatsApp, printed QR noticeboard posters, and local verified helpers.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-[#141B2E] p-1.5 rounded-2xl border border-slate-800">
        {[
          { id: 'whatsapp', label: 'WhatsApp / SMS Forward Bot', icon: MessageSquare },
          { id: 'qr', label: 'Printable QR Noticeboard Posters', icon: QrCode },
          { id: 'helpers', label: 'Community Trust Network', icon: UserCheck },
          { id: 'offline', label: 'Offline-Lite Scam Cache', icon: WifiOff },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                isActive
                  ? 'bg-[#10B981] text-[#0B1220] shadow-md shadow-[#10B981]/20'
                  : 'text-[#94A3B8] hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: WhatsApp / SMS Simulator */}
      {activeTab === 'whatsapp' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Info Side */}
          <div className="bg-[#141B2E] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-white">"Verify Before You Forward" WhatsApp & SMS Engine</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Many citizens in rural areas do not navigate browser apps. With our automated WhatsApp & SMS gateway, users simply forward suspicious text messages, images, or links to <strong className="text-white">+1 (800) BYTESPARK</strong>.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 bg-[#0B1220] rounded-2xl border border-slate-800 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">No App Download Required</h4>
                  <p className="text-xs text-[#94A3B8]">Works directly inside WhatsApp or basic SMS text messaging.</p>
                </div>
              </div>

              <div className="p-4 bg-[#0B1220] rounded-2xl border border-slate-800 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Voice Note Reply</h4>
                  <p className="text-xs text-[#94A3B8]">The bot sends back a spoken audio reply in the local language for non-literate users.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone Simulator Side */}
          <div className="bg-[#0B1220] border-4 border-slate-800 rounded-[36px] p-5 shadow-2xl max-w-sm mx-auto w-full space-y-4">
            
            {/* Phone Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-full bg-[#10B981] flex items-center justify-center font-bold text-[#0B1220] text-xs">
                  BS
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Bytespark WhatsApp Bot</div>
                  <div className="text-[10px] text-[#10B981] font-semibold">● Online • Official Verifier</div>
                </div>
              </div>
              <PhoneCall className="w-4 h-4 text-[#94A3B8]" />
            </div>

            {/* Chat History */}
            <div className="h-80 overflow-y-auto space-y-3 pr-1 text-xs">
              {waChat.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-line leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#10B981] text-[#0B1220] font-semibold rounded-tr-none'
                        : 'bg-[#141B2E] text-slate-200 border border-slate-800 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isWaLoading && (
                <div className="text-xs text-[#10B981] font-bold animate-pulse">
                  ⚡ Bytespark AI is analyzing forward message...
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="flex items-center space-x-2 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={waInput}
                onChange={(e) => setWaInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendWaMessage()}
                placeholder="Forward message here..."
                className="flex-1 bg-[#141B2E] text-xs text-white px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-[#10B981]"
              />
              <button
                onClick={handleSendWaMessage}
                disabled={isWaLoading}
                className="p-2.5 bg-[#10B981] text-[#0B1220] rounded-xl font-bold hover:bg-[#10B981]/90 transition-transform active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: QR Noticeboard Posters */}
      {activeTab === 'qr' && (
        <div className="bg-[#141B2E] border border-slate-800 rounded-3xl p-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Community QR Access Point Posters</h2>
              <p className="text-sm text-[#94A3B8]">
                Print these QR codes for community bulletin boards, schools, health clinics, and rural centers. Scanning opens the direct voice-guided verification tool instantly.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-5 py-3 bg-[#10B981] hover:bg-[#10B981]/90 text-[#0B1220] font-black text-xs rounded-xl flex items-center space-x-2 shrink-0 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Print Poster PDF</span>
            </button>
          </div>

          {/* Poster Graphic Mockup */}
          <div className="bg-[#0B1220] border-2 border-[#10B981]/40 rounded-3xl p-8 max-w-lg mx-auto text-center space-y-6 shadow-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#10B981]/20 border border-[#10B981]/40 rounded-full text-xs font-bold text-[#10B981]">
              <Shield className="w-4 h-4" />
              <span>UNESCO MIL 2026 COMMUNITY NOTICEBOARD</span>
            </div>

            <h3 className="text-2xl font-black text-white leading-tight">
              IS THIS NEWS REAL OR FAKE?
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Scan this QR code with any mobile camera to speak your question directly. No typing required!
            </p>

            {/* Simulated QR Code Graphic */}
            <div className="w-48 h-48 bg-white p-4 rounded-2xl mx-auto flex flex-col items-center justify-center shadow-lg border-4 border-[#10B981]">
              <QrCode className="w-36 h-36 text-slate-950" />
            </div>

            <div className="text-xs text-emerald-400 font-bold tracking-wider uppercase">
              SCAN TO VERIFY BY VOICE INSTANTLY
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Community Trust Network */}
      {activeTab === 'helpers' && (
        <div className="bg-[#141B2E] border border-slate-800 rounded-3xl p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-2xl font-black text-white">Verified Local Community Helpers</h2>
              <p className="text-xs text-[#94A3B8]">
                Trusted local figures (teachers, health officers, elders) providing human verification support alongside AI analysis.
              </p>
            </div>
            <button
              onClick={() => setRegisterModalOpen(true)}
              className="px-5 py-2.5 bg-[#10B981] text-[#0B1220] hover:bg-[#10B981]/90 font-black text-xs rounded-xl flex items-center space-x-2 shrink-0"
            >
              <UserCheck className="w-4 h-4" />
              <span>Register as Verified Helper</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiers.map((v) => (
              <div key={v.id} className="bg-[#0B1220] border border-slate-800/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] font-black text-lg flex items-center justify-center">
                    {v.avatarInitials}
                  </div>
                  <div>
                    <div className="text-base font-bold text-white flex items-center space-x-1">
                      <span>{v.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    </div>
                    <div className="text-xs text-[#10B981] font-semibold">{v.role}</div>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-[#94A3B8]">
                  <div>📍 <strong>Region:</strong> {v.region}</div>
                  <div>🏛️ <strong>Org:</strong> {v.organization}</div>
                  <div className="pt-2 text-emerald-400 font-bold">
                    ✓ Helped {v.totalHelpCount} citizens verify claims
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Registration Modal */}
          {registerModalOpen && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#141B2E] border-2 border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 relative animate-fadeIn">
                <h3 className="text-xl font-black text-white">Join Community Verifiers</h3>
                <p className="text-xs text-[#94A3B8]">
                  Help elderly and non-literate members of your town verify suspicious messages.
                </p>

                {regSuccess ? (
                  <div className="p-4 bg-[#10B981]/20 border border-[#10B981]/40 rounded-2xl text-center space-y-2 text-[#10B981]">
                    <Check className="w-8 h-8 mx-auto" />
                    <h4 className="font-bold text-sm">Welcome to the Network!</h4>
                    <p className="text-xs">Your verification badge has been activated.</p>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterVerifier} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">Full Name</label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full bg-[#0B1220] border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#10B981]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">Role / Profession</label>
                      <input
                        type="text"
                        required
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value)}
                        placeholder="e.g. Teacher, Community Nurse, Journalist"
                        className="w-full bg-[#0B1220] border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#10B981]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">Region / Town</label>
                      <input
                        type="text"
                        value={regRegion}
                        onChange={(e) => setRegRegion(e.target.value)}
                        placeholder="e.g. Kathmandu, Nepal"
                        className="w-full bg-[#0B1220] border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#10B981]"
                      />
                    </div>

                    <div className="flex items-center space-x-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setRegisterModalOpen(false)}
                        className="flex-1 p-3 bg-slate-800 text-slate-300 rounded-xl font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 p-3 bg-[#10B981] text-[#0B1220] rounded-xl font-black"
                      >
                        Activate Badge
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Offline-Lite Mode */}
      {activeTab === 'offline' && (
        <div className="bg-[#141B2E] border border-slate-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            <div className="p-3 bg-[#10B981]/20 border border-[#10B981]/40 rounded-2xl text-[#10B981]">
              <WifiOff className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Offline-Lite Scam Pattern Cache</h2>
              <span className="text-xs text-[#10B981] font-semibold">Pre-stored signatures work without active internet connectivity</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'Lottery & Prize Phishing', desc: 'Pre-cached detection patterns for claims requiring money transfers for fake prizes.' },
              { title: 'Voice Clone Emergency Scams', desc: 'Pre-cached signatures for fake hostage or emergency bail money call scripts.' },
              { title: 'Weather Panic Headlines', desc: 'Pre-cached verification tables for recurring fake storm and earthquake warnings.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#0B1220] p-5 rounded-2xl border border-slate-800 space-y-2">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
