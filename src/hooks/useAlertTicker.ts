import { useEffect, useState } from 'react';
import { tickerAlerts } from '../data/mockData';
import { TickerAlert } from '../types';

/**
 * Cycles the *active* ticker alert every `intervalMs` ms.
 * Returns the full list (the marquee renders all of them looped) and
 * the index of the currently highlighted one.
 */
export const useAlertTicker = (intervalMs: number = 6000) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveIndex((i) => (i + 1) % tickerAlerts.length);
    }, intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);

  const list: TickerAlert[] = tickerAlerts;
  const active = list[activeIndex];
  return { list, active, activeIndex };
};
