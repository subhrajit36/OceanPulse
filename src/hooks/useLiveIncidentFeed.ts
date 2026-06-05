import { useEffect, useRef } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { incidentTemplates } from '../data/mockData';
import { Incident } from '../types';

/**
 * Injects a fresh mock incident into the global feed every 3 seconds.
 * Caps the feed at 100 items.
 */
export const useLiveIncidentFeed = (intervalMs: number = 3000) => {
  const { setIncidents } = useDashboard();
  const counter = useRef(0);

  useEffect(() => {
    const tick = () => {
      const tpl = incidentTemplates[Math.floor(Math.random() * incidentTemplates.length)];
      counter.current += 1;
      const fresh: Incident = {
        ...tpl,
        id: `live-${Date.now()}-${counter.current}`,
        timestamp: Date.now(),
      };
      setIncidents((prev) => [fresh, ...prev].slice(0, 100));
    };
    const t = setInterval(tick, intervalMs);
    return () => clearInterval(t);
  }, [intervalMs, setIncidents]);
};
