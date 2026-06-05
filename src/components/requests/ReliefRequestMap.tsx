import { useMemo } from 'react';
import { LifeBuoy, Utensils, HeartPulse, Home, X, Clock, Users, MapPin } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import { useDashboard } from '../../context/DashboardContext';
import { ReliefRequest, ReliefType, Severity } from '../../types';

const typeMeta: Record<ReliefType, { icon: any; color: string; bg: string; label: string }> = {
  [ReliefType.RESCUE]:  { icon: LifeBuoy,    color: 'text-neon-coral', bg: 'bg-neon-coral/10', label: 'Rescue' },
  [ReliefType.FOOD]:    { icon: Utensils,    color: 'text-neon-amber', bg: 'bg-neon-amber/10', label: 'Food & Water' },
  [ReliefType.MEDICAL]: { icon: HeartPulse,  color: 'text-pink-400',   bg: 'bg-pink-400/10',   label: 'Medical Aid' },
  [ReliefType.SHELTER]: { icon: Home,        color: 'text-neon-blue',  bg: 'bg-neon-blue/10',  label: 'Shelter' },
};

const priColor = (p: Severity) =>
  p === Severity.CRITICAL ? 'border-neon-coral/60 bg-neon-coral/10 text-neon-coral'
  : p === Severity.HIGH   ? 'border-neon-amber/60 bg-neon-amber/10 text-neon-amber'
  : p === Severity.MEDIUM ? 'border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan'
  :                         'border-slatealert/60 bg-slatealert/10 text-slatealert';

const statusColor = (s: ReliefRequest['status']) =>
  s === 'Pending'    ? 'text-neon-amber'
  : s === 'Dispatched' ? 'text-neon-cyan'
  :                      'text-[#22d390]';

const fmtAge = (t: number) => {
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 60) return `${m}m`;
  return `${Math.floor(m / 60)}h ${m % 60}m`;
};

const ReliefRequestMap = () => {
  const { reliefRequests, selectedRelief, setSelectedRelief, setReliefRequests } = useDashboard();

  const stats = useMemo(() => ({
    open: reliefRequests.filter((r) => r.status === 'Pending').length,
    dispatched: reliefRequests.filter((r) => r.status === 'Dispatched').length,
    resolved: reliefRequests.filter((r) => r.status === 'Resolved').length,
  }), [reliefRequests]);

  const sorted = useMemo(() => {
    const order: Record<Severity, number> = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
    return [...reliefRequests].sort((a, b) => {
      if (a.status === 'Resolved' && b.status !== 'Resolved') return 1;
      if (b.status === 'Resolved' && a.status !== 'Resolved') return -1;
      return order[a.priority] - order[b.priority];
    });
  }, [reliefRequests]);

  const advance = (id: string) =>
    setReliefRequests((prev) => prev.map((r) => {
      if (r.id !== id) return r;
      const next: ReliefRequest['status'] =
        r.status === 'Pending'    ? 'Dispatched'
        : r.status === 'Dispatched' ? 'Resolved'
        :                             'Resolved';
      return { ...r, status: next };
    }));

  return (
    <DashboardCard
      title="Relief Requests"
      icon={<LifeBuoy size={16} />}
      className="h-full"
      actions={
        <div className="flex items-center gap-3 text-[9px] font-mono">
          <span className="text-slatealert">Open <span className="text-neon-amber font-bold">{stats.open}</span></span>
          <span className="text-slatealert">Dispatched <span className="text-neon-cyan font-bold">{stats.dispatched}</span></span>
          <span className="text-slatealert">Resolved <span className="text-[#22d390] font-bold">{stats.resolved}</span></span>
        </div>
      }
    >
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1.5 relative">
        {sorted.map((r) => {
          const meta = typeMeta[r.type];
          const Icon = meta.icon;
          const ageMin = (Date.now() - r.requestedAt) / 60000;
          const isStale = r.status !== 'Resolved' && ageMin > 120;
          return (
            <button
              key={r.id}
              onClick={() => setSelectedRelief(r)}
              className={`w-full text-left bg-ocean-900/40 border border-ocean-700/40 hover:border-ocean-700 rounded-lg p-2.5 transition-all ${isStale ? 'animate-pulse shadow-glow-coral' : ''}`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg ${meta.bg} flex items-center justify-center shrink-0`}>
                  <Icon size={16} className={meta.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-white">{meta.label}</span>
                    <span className={`text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border ${priColor(r.priority)}`}>{r.priority}</span>
                  </div>
                  <div className="text-[10px] text-slatealert font-mono truncate">{r.location.name}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-[10px] font-mono font-semibold ${statusColor(r.status)}`}>● {r.status}</div>
                  <div className="text-[9px] text-slatealert font-mono">{fmtAge(r.requestedAt)} ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-slatealert">
                <span className="flex items-center gap-1"><Users size={9} />{r.count} ppl</span>
                <span className="flex items-center gap-1"><MapPin size={9} />{r.location.lat.toFixed(2)}°, {r.location.lng.toFixed(2)}°</span>
                <span className="ml-auto text-ocean-700">{r.requesterId}</span>
              </div>
            </button>
          );
        })}

        {/* Slide-over detail panel */}
        {selectedRelief && (
          <div className="absolute inset-0 z-30 flex">
            <div
              className="flex-1 bg-ocean-950/60 backdrop-blur-[2px]"
              onClick={() => setSelectedRelief(null)}
            />
            <div className="w-72 bg-ocean-800/95 border-l border-ocean-700/50 backdrop-blur-md p-4 flex flex-col overflow-y-auto scrollbar-thin shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-9 h-9 rounded-lg ${typeMeta[selectedRelief.type].bg} flex items-center justify-center`}>
                    {(() => {
                      const I = typeMeta[selectedRelief.type].icon;
                      return <I size={18} className={typeMeta[selectedRelief.type].color} />;
                    })()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{typeMeta[selectedRelief.type].label}</div>
                    <div className="text-[10px] font-mono text-slatealert">{selectedRelief.id.toUpperCase()}</div>
                  </div>
                </div>
                <button onClick={() => setSelectedRelief(null)} className="text-slatealert hover:text-white p-1 rounded hover:bg-ocean-700/40"><X size={16} /></button>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="bg-ocean-900/60 border border-ocean-700/40 rounded p-2 font-mono">
                  <div className="text-[9px] uppercase tracking-widest text-slatealert">Priority</div>
                  <div className={`text-sm font-bold mt-0.5 ${priColor(selectedRelief.priority).split(' ').find(c => c.startsWith('text-'))}`}>
                    {selectedRelief.priority}
                  </div>
                </div>

                <div className="bg-ocean-900/60 border border-ocean-700/40 rounded p-2 space-y-1 font-mono">
                  <div className="flex justify-between"><span className="text-slatealert text-[9px] uppercase tracking-widest">Status</span><span className={`text-[11px] font-bold ${statusColor(selectedRelief.status)}`}>{selectedRelief.status}</span></div>
                  <div className="flex justify-between"><span className="text-slatealert text-[9px] uppercase tracking-widest">People</span><span className="text-white">{selectedRelief.count}</span></div>
                  <div className="flex justify-between"><span className="text-slatealert text-[9px] uppercase tracking-widest">Reqstr</span><span className="text-white">{selectedRelief.requesterId}</span></div>
                  <div className="flex justify-between"><span className="text-slatealert text-[9px] uppercase tracking-widest">Age</span><span className="text-white flex items-center gap-1"><Clock size={10} />{fmtAge(selectedRelief.requestedAt)}</span></div>
                </div>

                <div className="bg-ocean-900/60 border border-ocean-700/40 rounded p-2 font-mono">
                  <div className="text-[9px] uppercase tracking-widest text-slatealert mb-0.5">Location</div>
                  <div className="text-white text-[11px]">{selectedRelief.location.name}</div>
                  <div className="text-slatealert text-[10px]">{selectedRelief.location.lat.toFixed(4)}°, {selectedRelief.location.lng.toFixed(4)}°</div>
                </div>

                <div className="bg-ocean-900/60 border border-ocean-700/40 rounded p-2">
                  <div className="text-[9px] uppercase tracking-widest text-slatealert mb-0.5 font-mono">Notes</div>
                  <div className="text-white/90 text-[11px] leading-relaxed">{selectedRelief.notes}</div>
                </div>
              </div>

              <div className="mt-auto pt-3 space-y-1.5">
                <button
                  onClick={() => { advance(selectedRelief.id); setSelectedRelief(null); }}
                  disabled={selectedRelief.status === 'Resolved'}
                  className="w-full bg-neon-cyan text-ocean-950 font-bold text-xs py-2 rounded-lg shadow-glow-cyan hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {selectedRelief.status === 'Pending' ? 'Dispatch Team' : selectedRelief.status === 'Dispatched' ? 'Mark Resolved' : 'Resolved'}
                </button>
                <button
                  onClick={() => setSelectedRelief(null)}
                  className="w-full text-slatealert text-xs py-1.5 rounded-lg hover:bg-ocean-700/40"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardCard>
  );
};

export default ReliefRequestMap;
