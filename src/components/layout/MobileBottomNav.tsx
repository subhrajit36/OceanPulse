import { Map as MapIcon, Radio, BrainCircuit, Send, LifeBuoy } from 'lucide-react';
import { useDashboard, MobileTab } from '../../context/DashboardContext';

const items: { id: MobileTab; label: string; icon: any }[] = [
  { id: 'map',    label: 'Map',    icon: MapIcon },
  { id: 'feed',   label: 'Feed',   icon: Radio },
  { id: 'ai',     label: 'AI',     icon: BrainCircuit },
  { id: 'alerts', label: 'Alerts', icon: Send },
  { id: 'relief', label: 'Relief', icon: LifeBuoy },
];

const MobileBottomNav = () => {
  const { mobileTab, setMobileTab } = useDashboard();
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 backdrop-blur-lg bg-ocean-900/95 border-t border-ocean-700/60 grid grid-cols-5 shadow-[0_-8px_24px_rgba(0,0,0,0.4)]">
      {items.map(({ id, label, icon: Icon }) => {
        const active = mobileTab === id;
        return (
          <button
            key={id}
            onClick={() => setMobileTab(id)}
            className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 transition-colors ${
              active ? 'text-neon-cyan' : 'text-slatealert hover:text-white'
            }`}
            aria-label={label}
          >
            <Icon size={18} />
            <span className="text-[9px] font-mono uppercase tracking-wider">{label}</span>
            {active && <span className="absolute top-0 inset-x-0 mx-auto w-8 h-0.5 bg-neon-cyan rounded-b shadow-glow-cyan" />}
          </button>
        );
      })}
    </nav>
  );
};

export default MobileBottomNav;
