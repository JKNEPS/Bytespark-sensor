import React, { useState } from 'react';
import {
  TrendingUp,
  AlertTriangle,
  Globe,
  Download,
  Filter,
  ShieldCheck,
  XCircle,
  Eye,
  FileSpreadsheet,
  Zap,
  Radio
} from 'lucide-react';
import { Language, TrendingClaim, VerdictType } from '../types';

interface TrendsPageProps {
  selectedLang: Language;
  onNavigate: (page: string) => void;
}

export const TrendsPage: React.FC<TrendsPageProps> = ({ selectedLang, onNavigate }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterRisk, setFilterRisk] = useState<string>('all');

  const trendingClaims: TrendingClaim[] = [
    {
      id: 'trend-1',
      claim: 'Viral WhatsApp video showing alleged glowing chemical cloud over city center',
      verdict: 'fake',
      category: 'video',
      location: 'South Asia (Nepal & India)',
      timestamp: '15 mins ago',
      verifyCount: 8420,
      viralRiskLevel: 'Critical',
      summary: 'Altered CGI clip generated using Flux video diffusion; physical lighting angles fail optical continuity checks.',
    },
    {
      id: 'trend-2',
      claim: 'Circular social post alleging instant 200% tax rebate via non-government link',
      verdict: 'fake',
      category: 'link',
      location: 'Latin America (Mexico & Colombia)',
      timestamp: '42 mins ago',
      verifyCount: 6190,
      viralRiskLevel: 'High',
      summary: 'Phishing scam impersonating revenue authorities; domain registered 48 hours ago.',
    },
    {
      id: 'trend-3',
      claim: 'Photo claiming major bridge collapse during storm event',
      verdict: 'misleading',
      category: 'image',
      location: 'Southeast Asia',
      timestamp: '2 hours ago',
      verifyCount: 4120,
      viralRiskLevel: 'Medium',
      summary: 'Real photograph from a 2018 demolition recycled out-of-context with false weather captions.',
    },
    {
      id: 'trend-4',
      claim: 'Official WHO announcement regarding seasonal health recommendations',
      verdict: 'real',
      category: 'text',
      location: 'Global',
      timestamp: '3 hours ago',
      verifyCount: 12900,
      viralRiskLevel: 'Low',
      summary: 'Verified authentic guidance published directly on WHO primary press releases.',
    },
    {
      id: 'trend-5',
      claim: 'Cloned audio recording of mayor announcing emergency weekend lockdown',
      verdict: 'fake',
      category: 'voice',
      location: 'Europe (France)',
      timestamp: '5 hours ago',
      verifyCount: 3840,
      viralRiskLevel: 'High',
      summary: 'Neural voice clone created using ElevenLabs synthesis model; spectral pitch artifacts detected.',
    },
  ];

  const filtered = trendingClaims.filter((c) => {
    if (filterCategory !== 'all' && c.category !== filterCategory) return false;
    if (filterRisk !== 'all' && c.viralRiskLevel !== filterRisk) return false;
    return true;
  });

  const handleExportData = (format: 'csv' | 'json') => {
    const dataStr = format === 'json' 
      ? JSON.stringify(trendingClaims, null, 2)
      : 'ID,Claim,Verdict,Location,Risk,Scans\n' + trendingClaims.map(c => `"${c.id}","${c.claim}","${c.verdict}","${c.location}","${c.viralRiskLevel}",${c.verifyCount}`).join('\n');
    
    const blob = new Blob([dataStr], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bytespark_disinformation_trends_${Date.now()}.${format}`;
    a.click();
  };

  const getVerdictBadge = (verdict: VerdictType) => {
    switch (verdict) {
      case 'real':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40">✓ REAL</span>;
      case 'fake':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40">✕ FAKE</span>;
      case 'misleading':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40">⚠ MISLEADING</span>;
      default:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-400 border border-amber-500/40">? UNVERIFIED</span>;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'Critical':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-500 text-white animate-pulse">CRITICAL RISK</span>;
      case 'High':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/30 text-amber-300 border border-amber-500/40">HIGH RISK</span>;
      case 'Medium':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">MEDIUM</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 text-emerald-300">LOW</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 py-8">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold">
            <Radio className="w-4 h-4 animate-pulse text-[#10B981]" />
            <span>Live Early-Warning Threat Feed</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Misinformation Trends Dashboard
          </h1>
          <p className="text-[#94A3B8] text-base max-w-2xl">
            Real-time telemetry monitoring viral false claims, deepfake surges, and scam campaigns for journalists, NGOs, and policymakers.
          </p>
        </div>

        {/* Data Export Options */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => handleExportData('json')}
            className="px-4 py-2.5 bg-[#141B2E] hover:bg-slate-800 text-white border border-slate-700 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4 text-[#10B981]" />
            <span>Export JSON</span>
          </button>
          <button
            onClick={() => handleExportData('csv')}
            className="px-4 py-2.5 bg-[#10B981] hover:bg-[#10B981]/90 text-[#0B1220] rounded-xl text-xs font-extrabold flex items-center space-x-2 transition-transform active:scale-95"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export NGO CSV</span>
          </button>
        </div>
      </div>

      {/* Real-time Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Scans Processed (24h)', val: '48,920', sub: '+18% vs yesterday', color: 'text-[#10B981]' },
          { label: 'Deepfakes Flagged', val: '1,420', sub: '89.4% AI Vision accuracy', color: 'text-rose-400' },
          { label: 'Active Disinfo Surge', val: 'South Asia & LATAM', sub: 'High viral forwarding', color: 'text-amber-400' },
          { label: 'Community Verifiers', val: '1,280 Leaders', sub: 'Across 42 regions', color: 'text-teal-400' },
        ].map((m, i) => (
          <div key={i} className="bg-[#141B2E] border border-slate-800 rounded-2xl p-5 space-y-1 shadow-lg">
            <span className="text-xs font-bold text-[#94A3B8]">{m.label}</span>
            <div className={`text-2xl font-black ${m.color}`}>{m.val}</div>
            <p className="text-[11px] text-slate-400">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* Filter Controls & Live Claims Feed */}
      <div className="bg-[#141B2E] border border-slate-800 rounded-3xl p-6 space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-[#10B981]" />
            <h3 className="text-lg font-bold text-white">Trending Viral Claims & Fake Reports</h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center space-x-1.5 text-xs text-[#94A3B8]">
              <Filter className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Filter Category:</span>
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-[#0B1220] text-xs text-white border border-slate-800 rounded-lg px-3 py-1.5 font-semibold focus:outline-none focus:border-[#10B981]"
            >
              <option value="all">All Formats</option>
              <option value="image">Image Deepfakes</option>
              <option value="video">Video CGI/Deepfakes</option>
              <option value="text">Text Rumors</option>
              <option value="link">Phishing Links</option>
              <option value="voice">Audio Clones</option>
            </select>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="bg-[#0B1220] text-xs text-white border border-slate-800 rounded-lg px-3 py-1.5 font-semibold focus:outline-none focus:border-[#10B981]"
            >
              <option value="all">All Risk Levels</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
            </select>
          </div>
        </div>

        {/* Claims Table / Cards */}
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#0B1220] p-5 rounded-2xl border border-slate-800/80 hover:border-[#10B981]/50 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  {getVerdictBadge(item.verdict)}
                  {getRiskBadge(item.viralRiskLevel)}
                  <span className="text-xs text-[#94A3B8] font-medium flex items-center space-x-1">
                    <Globe className="w-3.5 h-3.5 text-teal-400" />
                    <span>{item.location}</span>
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-semibold">
                  {item.verifyCount.toLocaleString()} verification requests • {item.timestamp}
                </span>
              </div>

              <h4 className="text-base font-bold text-white leading-snug">
                "{item.claim}"
              </h4>

              <p className="text-xs text-[#94A3B8] leading-relaxed">
                <strong className="text-slate-200">Forensic Analysis:</strong> {item.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={() => onNavigate('verify')}
            className="px-6 py-3 bg-[#10B981] hover:bg-[#10B981]/90 text-[#0B1220] font-black text-xs rounded-xl shadow-lg transition-transform active:scale-95"
          >
            Submit a Suspicious Claim for Real-Time Analysis
          </button>
        </div>

      </div>

    </div>
  );
};
