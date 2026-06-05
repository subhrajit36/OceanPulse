import { useEffect, useState } from 'react';

export interface LiveMetrics {
  reportsProcessed: number;
  modelAccuracy: number;
  languagesDetected: number;
  history: { t: number; v: number }[];
}

const seed: LiveMetrics = {
  reportsProcessed: 14_847,
  modelAccuracy: 94.3,
  languagesDetected: 12,
  history: Array.from({ length: 24 }, (_, i) => ({ t: i, v: 92 + Math.sin(i / 2) * 1.4 })),
};

/**
 * Every 2 seconds nudges metrics by small deltas so the cards feel "live".
 */
export const useMetricsSimulator = (intervalMs: number = 2000): LiveMetrics => {
  const [metrics, setMetrics] = useState<LiveMetrics>(seed);

  useEffect(() => {
    const t = setInterval(() => {
      setMetrics((m) => {
        const reports = m.reportsProcessed + Math.floor(Math.random() * 6) + 1;
        const acc = Math.min(99.9, Math.max(88, m.modelAccuracy + (Math.random() - 0.5) * 0.4));
        const next = [...m.history.slice(1), { t: m.history.length, v: acc }];
        return {
          reportsProcessed: reports,
          modelAccuracy: parseFloat(acc.toFixed(2)),
          languagesDetected: m.languagesDetected,
          history: next,
        };
      });
    }, intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);

  return metrics;
};
