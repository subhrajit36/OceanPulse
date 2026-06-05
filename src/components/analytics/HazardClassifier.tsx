import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { hazardClassifications } from '../../data/mockData';

const colorFor = (c: number) =>
  c >= 90 ? '#64ffda' :
  c >= 80 ? '#57cbff' :
  c >= 70 ? '#ffc107' :
            '#ff6b6b';

const ClassifierTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-ocean-900/95 border border-ocean-700/50 rounded-md px-2.5 py-2 text-[10px] backdrop-blur-md shadow-xl space-y-0.5">
      <div className="text-white font-semibold">{d.hazardType}</div>
      <div className="text-slatealert font-mono">Confidence: <span className="text-white">{d.confidence}%</span></div>
      <div className="text-slatealert font-mono">Model: <span className="text-neon-cyan">{d.model}</span></div>
      <div className="text-slatealert font-mono">Lang: <span className="text-white">{d.language}</span></div>
      <div className="text-slatealert font-mono">Latency: <span className="text-neon-amber">{d.ms} ms</span></div>
    </div>
  );
};

const HazardClassifier = () => {
  return (
    <div className="h-full w-full flex flex-col">
      <div className="text-[10px] uppercase tracking-widest text-slatealert px-1 pb-1">Hazard Classifier</div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hazardClassifications} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#8892b0', fontSize: 9 }} stroke="#1d3461" />
            <YAxis type="category" dataKey="hazardType" tick={{ fill: '#ccd6f6', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#1d3461" width={100} />
            <Tooltip content={<ClassifierTooltip />} cursor={{ fill: '#1d346155' }} />
            <Bar dataKey="confidence" radius={[0, 4, 4, 0]}>
              {hazardClassifications.map((d, i) => (
                <Cell key={i} fill={colorFor(d.confidence)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HazardClassifier;
