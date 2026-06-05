import { useState, useMemo } from 'react';
import { Radio, Check, Flag, ArrowUpRight, AtSign, MessageCircle, Smartphone, Globe } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import { useDashboard } from '../../context/DashboardContext';
import { Incident, IncidentSource, Severity } from '../../types';

const sevBadge = (s: Severity) =>
  s === Severity.CRITICAL ? 'bg-neon-coral/15 text-neon-coral border-neon-coral/40'
  : s === Severity.HIGH    ? 'bg-neon-amber/15 text-neon-amber border-neon-amber/40'
  : s === Severity.MEDIUM  ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40'
  :                          'bg-slatealert/15 text-slatealert border-slatealert/40';

const sourceBadge = (s: IncidentSource) =>
  s === IncidentSource.TWITTER  ? 'bg-neon-blue/15 text-neon-blue border-neon-blue/40'
  : s === IncidentSource.REDDIT ? 'bg-neon-amber/15 text-neon-amber border-neon-amber/40'
  : s === IncidentSource.APP    ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40'
  :                               'bg-slatealert/15 text-slatealert border-slatealert/40';

const SourceIcon = ({ s }: { s: IncidentSource }) => {
  if (s === IncidentSource.TWITTER) return <AtSign size={11} />;
  if (s === IncidentSource.REDDIT)  return <MessageCircle size={11} />;
  if (s === IncidentSource.APP)     return <Smartphone size={11} />;
  return <Globe size={11} />;
};

const relTime = (t: number) => {
  const s = Math.max(0, Math.floor((Date.now() - t) / 1000));
  if (s < 5)    return 'just now';
  if (s < 60)   return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m ago`;
};

const FILTERS = ['All', 'Verified', 'Unverified', 'Critical', 'Twitter', 'Reddit', 'App'] as const;
type Filter = typeof FILTERS[number];

const CrowdsourcedFeed = () => {
  const { incidents, setIncidents } = useDashboard();
  const [filter, setFilter] = useState<Filter>('All');

  const filtered = useMemo(() => incidents.filter((i) => {
    switch (filter) {
      case 'Verified':   return i.verified;
      case 'Unverified': return !i.verified;
      case 'Critical':   return i.severity === Severity.CRITICAL;
      case 'Twitter':    return i.source === IncidentSource.TWITTER;
      case 'Reddit':     return i.source === IncidentSource.REDDIT;
      case 'App':        return i.source === IncidentSource.APP;
      default:           return true;
    }
  }), [incidents, filter]);

  const verify = (id: string) =>
    setIncidents((prev) => prev.map((i) => i.id === id ? { ...i, verified: true } : i));
  const flag = (id: string) =>
    setIncidents((prev) => prev.map((i) => i.id === id ? { ...i, verified: false, confidence: Math.max(20, i.confidence - 15) } : i));
  const escalate = (id: string) =>
    setIncidents((prev) => prev.map((i) => {
      if (i.id !== id) return i;
      const next = i.severity === Severity.LOW ? Severity.MEDIUM
                 : i.severity === Severity.MEDIUM ? Severity.HIGH
                 : i.severity === Severity.HIGH ? Severity.CRITICAL
                 : Severity.CRITICAL;
      return { ...i, severity: next, verified: true };
    }));

  return (
    <DashboardCard
      title="Crowdsourced Feed"
      icon={<Radio size={16} />}
      className="h-full"
      actions={
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-neon-cyan">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan" /></span>
          STREAMING
        </span>
      }
    >
      <div className="px-3 py-2 border-b border-ocean-700/40 flex gap-1.5 overflow-x-auto scrollbar-thin shrink-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-[10px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap border transition-all ${
              filter === f
                ? 'bg-neon-cyan text-ocean-950 border-neon-cyan shadow-glow-cyan'
                : 'border-ocean-700/50 text-slatealert hover:text-white hover:border-ocean-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scroll-smooth">
        {filtered.length === 0 && (
          <div className="text-center text-slatealert text-xs py-12">No incidents match this filter.</div>
        )}
        {filtered.map((i: Incident, idx) => (
          <div
            key={i.id}
            className={`px-3 py-2.5 border-b border-ocean-700/30 hover:bg-ocean-800/40 transition-colors ${idx === 0 && i.id.startsWith('live-') ? 'animate-fadeInGlow' : ''}`}
          >
            <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
              <span className={`flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border ${sourceBadge(i.source)}`}>
                <SourceIcon s={i.source} />{i.source}
              </span>
              <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${sevBadge(i.severity)}`}>
                {i.severity}
              </span>
              {i.verified && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border bg-[#22d39022] text-[#22d390] border-[#22d39055]">VERIFIED</span>
              )}
              {i.language && (
                <span className="text-[9px] font-mono text-slatealert px-1.5 py-0.5 rounded border border-ocean-700/40">{i.language}</span>
              )}
              <span className="ml-auto text-[10px] font-mono text-slatealert">{relTime(i.timestamp)}</span>
            </div>

            <div className="flex items-baseline gap-2 text-[11px]">
              <span className="text-neon-cyan font-mono font-medium">{i.username}</span>
              <span className="text-slatealert">·</span>
              <span className="text-slatealert font-mono">{i.location.district}</span>
              <span className="text-slatealert">·</span>
              <span className="text-slatealert font-mono">{i.location.lat.toFixed(2)}°, {i.location.lng.toFixed(2)}°</span>
            </div>

            <p className="text-[12px] text-white/90 mt-1 leading-relaxed">
              {i.message.length > 120 ? i.message.slice(0, 120) + '…' : i.message}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[9px] text-slatealert font-mono mb-0.5">
                  <span>AI Confidence</span>
                  <span className="text-white">{i.confidence}%</span>
                </div>
                <div className="h-1 rounded-full bg-ocean-900 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${i.confidence}%`,
                      background: i.confidence >= 85 ? '#64ffda' : i.confidence >= 70 ? '#57cbff' : i.confidence >= 55 ? '#ffc107' : '#ff6b6b',
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => verify(i.id)} className="p-1.5 rounded text-slatealert hover:text-[#22d390] hover:bg-[#22d39022] transition-all" title="Verify"><Check size={12} /></button>
                <button onClick={() => flag(i.id)}    className="p-1.5 rounded text-slatealert hover:text-neon-amber hover:bg-neon-amber/10 transition-all" title="Flag"><Flag size={12} /></button>
                <button onClick={() => escalate(i.id)}className="p-1.5 rounded text-slatealert hover:text-neon-coral hover:bg-neon-coral/10 transition-all" title="Escalate"><ArrowUpRight size={12} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default CrowdsourcedFeed;
