import { useState } from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useAlertTicker } from '../../hooks/useAlertTicker';
import { Severity } from '../../types';

const sevColor = (s: Severity) =>
  s === Severity.CRITICAL ? 'text-neon-coral'
  : s === Severity.HIGH    ? 'text-neon-amber'
  : s === Severity.MEDIUM  ? 'text-neon-cyan'
  :                          'text-slatealert';

const TopBar = () => {
  const {
    activePage,
    sidebarCollapsed, setSidebarCollapsed,
    mobileSidebarOpen, setMobileSidebarOpen,
    systemStatus,
  } = useDashboard();
  const { list, activeIndex } = useAlertTicker();
  const [searchFocused, setSearchFocused] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const onHamburger = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      setMobileSidebarOpen(!mobileSidebarOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const statusTextClass = systemStatus === 'CONNECTED' ? 'text-neon-cyan'
                       : systemStatus === 'DEGRADED'  ? 'text-neon-amber'
                       :                                'text-neon-coral';
  const statusBgClass   = systemStatus === 'CONNECTED' ? 'bg-neon-cyan'
                       : systemStatus === 'DEGRADED'  ? 'bg-neon-amber'
                       :                                'bg-neon-coral';

  const breadcrumbLabel: Record<string, string> = {
    Dashboard: 'Dashboard',
    LiveMap: 'Live Map',
    Reports: 'Incident Reports',
    Analytics: 'AI Analytics',
    Notifications: 'Notification Rules',
    SafeZones: 'Safe Zones',
  };

  const currentTicker = list[activeIndex];

  return (
    <header className="h-14 lg:h-16 backdrop-blur-md bg-ocean-800/60 border-b border-ocean-700/50 flex items-center px-3 lg:px-4 gap-2 lg:gap-4 shrink-0 relative z-30">
      <button
        onClick={onHamburger}
        className="text-slatealert hover:text-white p-1.5 rounded-lg hover:bg-ocean-700/30 transition-all shrink-0"
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      <div className="hidden md:flex items-center gap-2 text-xs whitespace-nowrap">
        <span className="text-slatealert">OceanPulse</span>
        <span className="text-ocean-700">/</span>
        <span className="text-white font-semibold">{breadcrumbLabel[activePage] || activePage}</span>
      </div>

      {/* Mobile compact ticker */}
      <div className="lg:hidden flex-1 flex items-center gap-1.5 text-[11px] font-mono min-w-0">
        <span className={`${sevColor(currentTicker.severity)} text-base leading-none shrink-0`}>{currentTicker.icon}</span>
        <span className="text-white/90 truncate">{currentTicker.text}</span>
      </div>

      {/* Desktop marquee */}
      <div className="hidden lg:flex flex-1 mx-4 overflow-hidden relative h-10 items-center rounded-lg border border-ocean-700/30 bg-ocean-900/40">
        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ocean-900 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ocean-900 to-transparent pointer-events-none z-10" />
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {[...list, ...list].map((a, i) => (
            <span key={i} className="text-xs flex items-center gap-2 px-2">
              <span className={`${sevColor(a.severity)} text-base leading-none`}>{a.icon}</span>
              <span className={`${i % list.length === activeIndex ? 'text-white font-semibold' : 'text-slatealert'} transition-colors`}>
                {a.text}
              </span>
              <span className="text-ocean-700">|</span>
            </span>
          ))}
        </div>
      </div>

      <div className={`hidden md:flex items-center bg-ocean-900/60 border border-ocean-700/40 rounded-lg overflow-hidden transition-all duration-300 ${searchFocused ? 'w-72 ring-1 ring-neon-cyan/40' : 'w-48'}`}>
        <div className="px-3 text-slatealert"><Search size={14} /></div>
        <input
          type="text"
          placeholder="Search incidents, locations..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent flex-1 py-2 pr-3 text-xs text-white placeholder:text-slatealert outline-none"
        />
      </div>
      <button
        className="md:hidden text-slatealert hover:text-white p-1.5 rounded-lg hover:bg-ocean-700/30 transition-all shrink-0"
        aria-label="Search"
      >
        <Search size={16} />
      </button>

      <div className="flex items-center gap-1.5 px-2 lg:px-3 py-1 lg:py-1.5 bg-ocean-900/60 rounded-full border border-ocean-700/40 shrink-0">
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${statusBgClass} opacity-75`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${statusBgClass}`} />
        </span>
        <span className={`hidden sm:inline text-[10px] font-mono font-semibold ${statusTextClass} tracking-wider`}>{systemStatus}</span>
      </div>

      <button className="relative text-slatealert hover:text-white p-1.5 lg:p-2 rounded-lg hover:bg-ocean-700/30 transition-all shrink-0" aria-label="Notifications">
        <Bell size={16} />
        <span className="absolute -top-0.5 -right-0.5 bg-neon-coral text-[9px] text-white font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-glow-coral">7</span>
      </button>

      <div className="relative shrink-0">
        <button
          onClick={() => setUserMenuOpen(!userMenuOpen)}
          className="flex items-center gap-2 hover:bg-ocean-700/30 px-1.5 lg:px-2 py-1 lg:py-1.5 rounded-lg transition-all"
        >
          <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-ocean-950 font-bold text-xs">AM</div>
          <div className="text-left hidden xl:block">
            <div className="text-xs text-white font-semibold leading-tight">Arjun Mehta</div>
            <div className="text-[10px] text-slatealert leading-tight">Disaster Analyst</div>
          </div>
          <ChevronDown size={14} className="text-slatealert hidden xl:block" />
        </button>
        {userMenuOpen && (
          <div className="absolute right-0 mt-2 w-44 bg-ocean-800 border border-ocean-700/50 rounded-lg shadow-xl py-1 text-xs z-40">
            <button className="block w-full text-left px-4 py-2 text-slatealert hover:bg-ocean-700/40 hover:text-white">Profile</button>
            <button className="block w-full text-left px-4 py-2 text-slatealert hover:bg-ocean-700/40 hover:text-white">Settings</button>
            <button className="block w-full text-left px-4 py-2 text-slatealert hover:bg-ocean-700/40 hover:text-white">Sign Out</button>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
