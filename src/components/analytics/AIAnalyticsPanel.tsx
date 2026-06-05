import { useEffect, useState } from 'react';
import { BrainCircuit } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import DashboardCard from '../ui/DashboardCard';
import NLPClusterChart from './NLPClusterChart';
import HazardClassifier from './HazardClassifier';
import { useMetricsSimulator } from '../../hooks/useMetricsSimulator';

const LANGS = ['Hindi', 'Bengali', 'Tamil', 'Telugu', 'Odia', 'English', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Assamese'];

const AnimatedNumber = ({ value, format = 'int' }: { value: number; format?: 'int' | 'pct' }) => {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const start = display;
    const delta = value - start;
    const duration = 600;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(start + delta * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <span>{format === 'pct' ? display.toFixed(2) + '%' : Math.floor(display).toLocaleString('en-IN')}</span>
  );
};

const AIAnalyticsPanel = () => {
  const metrics = useMetricsSimulator();

  return (
    <DashboardCard
      title="AI Analytics"
      icon={<BrainCircuit size={16} />}
      className="h-full"
      actions={<span className="text-[10px] font-mono text-slatealert">Multilingual NLP · v3.2</span>}
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 p-3 min-h-0">
        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-2 min-h-[180px]">
          <NLPClusterChart />
        </div>
        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-2 min-h-[180px]">
          <HazardClassifier />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 px-3 pb-3 shrink-0">
        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-2.5">
          <div className="text-[9px] uppercase tracking-widest text-slatealert">Reports Processed</div>
          <div className="text-xl font-bold font-mono text-neon-cyan mt-1">
            <AnimatedNumber value={metrics.reportsProcessed} />
          </div>
          <div className="text-[9px] text-slatealert mt-0.5">+{Math.floor(Math.random() * 5) + 1} since last tick</div>
        </div>

        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-2.5">
          <div className="text-[9px] uppercase tracking-widest text-slatealert">Languages Detected</div>
          <div className="text-xl font-bold font-mono text-neon-amber mt-1">{metrics.languagesDetected}</div>
          <div className="text-[9px] text-slatealert mt-0.5 truncate" title={LANGS.join(', ')}>{LANGS.slice(0, 5).join(', ')}…</div>
        </div>

        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-2.5 flex flex-col">
          <div className="text-[9px] uppercase tracking-widest text-slatealert">Model Accuracy</div>
          <div className="text-xl font-bold font-mono text-neon-blue mt-1">
            <AnimatedNumber value={metrics.modelAccuracy} format="pct" />
          </div>
          <div className="flex-1 -mx-1 -mb-1 mt-0.5 min-h-[18px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics.history}>
                <Line type="monotone" dataKey="v" stroke="#57cbff" strokeWidth={1.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};

export default AIAnalyticsPanel;
