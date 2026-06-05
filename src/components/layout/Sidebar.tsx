import { useState, useEffect } from 'react';
import {
  LayoutDashboard, Map, FileWarning, BrainCircuit, Bell, ShieldCheck,
  ChevronLeft, ChevronRight, Waves, X,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const navItems = [
  { id: 'Dashboard',     label: 'Dashboard',          icon: LayoutDashboard },
  { id: 'LiveMap',       label: 'Live Map',           icon: Map },
  { id: 'Reports',       label: 'Incident Reports',   icon: FileWarning },
  { id: 'Analytics',     label: 'AI Analytics',       icon: BrainCircuit },
  { id: 'Notifications', label: 'Notification Rules', icon: Bell },
  { id: 'SafeZones',     label: 'Safe Zones',         icon: ShieldCheck },
];

const Sidebar = () => {
  const {
    activePage, setActivePage,
    sidebarCollapsed, setSidebarCollapsed,
    mobileSidebarOpen, setMobileSidebarOpen,
  } = useDashboard();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {mobileSidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-ocean-950/70 backdrop-blur-sm z-40"
        />
      )}

      <aside
        className={`
          ${sidebarCollapsed ? 'lg:w-16' : 'lg:w-64'}
          w-64 bg-ocean-900 border-r border-ocean-700/40 flex flex-col h-full
          transition-[transform,width] duration-300 ease-in-out shrink-0
          fixed lg:static inset-y-0 left-0 z-50
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-neon-cyan/40 to-transparent pointer-events-none" />

        <div className="p-4 border-b border-ocean-700/40 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center shadow-glow-cyan shrink-0">
            <Waves size={20} className="text-ocean-950" strokeWidth={2.5} />
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden whitespace-nowrap flex-1 min-w-0">
              <h1 className="text-white font-bold text-base tracking-tight leading-tight">OceanPulse</h1>
              <p className="text-slatealert text-[9px] uppercase tracking-[0.18em] leading-tight mt-0.5">Ocean Intelligence Platform</p>
            </div>
          )}
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden text-slatealert hover:text-white p-1 rounded hover:bg-ocean-800 shrink-0"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => { setActivePage(id); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group ${
                  active
                    ? 'bg-ocean-700/40 text-neon-cyan shadow-[0_0_12px_rgba(100,255,218,0.12)]'
                    : 'text-slatealert hover:bg-ocean-800/50 hover:text-white'
                }`}
                title={sidebarCollapsed ? label : ''}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-neon-cyan rounded-r shadow-[0_0_8px_rgba(100,255,218,0.7)]" />
                )}
                <Icon size={18} className="shrink-0" />
                {!sidebarCollapsed && <span className="whitespace-nowrap">{label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-ocean-700/40">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex w-full items-center gap-2 px-3 py-2 rounded-lg text-slatealert hover:bg-ocean-800/50 hover:text-white text-xs transition-all"
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
          {!sidebarCollapsed && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-ocean-800/50 border border-ocean-700/30 text-[10px] text-slatealert space-y-1 font-mono">
              <div className="flex justify-between"><span>Version</span><span className="text-neon-cyan">v2.4.1</span></div>
              <div className="flex justify-between"><span>Uptime</span><span className="text-neon-cyan">99.97%</span></div>
              <div className="flex justify-between"><span>Session</span><span className="text-white">{fmt(seconds)}</span></div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
