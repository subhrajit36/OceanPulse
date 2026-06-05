import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { nlpClusters } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-ocean-900/95 border border-ocean-700/50 rounded-md px-2.5 py-1.5 text-[10px] backdrop-blur-md shadow-xl">
      <div className="text-white font-semibold mb-1">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-slatealert">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span>{p.name}:</span>
          <span className="text-white font-mono">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const NLPClusterChart = () => {
  return (
    <div className="h-full w-full flex flex-col">
      <div className="text-[10px] uppercase tracking-widest text-slatealert px-1 pb-1">NLP Clusters</div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={nlpClusters} outerRadius="72%">
            <PolarGrid stroke="#1d3461" />
            <PolarAngleAxis dataKey="hazardType" tick={{ fill: '#8892b0', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
            <PolarRadiusAxis tick={{ fill: '#8892b0', fontSize: 8 }} angle={30} domain={[0, 100]} stroke="#1d3461" />
            <Radar name="Twitter Stream"   dataKey="twitterScore" stroke="#64ffda" fill="#64ffda" fillOpacity={0.28} isAnimationActive={true} />
            <Radar name="Crowdsource App"  dataKey="appScore"     stroke="#ffc107" fill="#ffc107" fillOpacity={0.22} isAnimationActive={true} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 10, color: '#8892b0' }} iconSize={8} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default NLPClusterChart;
