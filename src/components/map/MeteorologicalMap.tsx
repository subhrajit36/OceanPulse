import { useEffect, useState, useMemo } from 'react';
import { Wind, Waves as WavesIcon, Droplets, ShieldCheck, ZoomIn, ZoomOut, Layers } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import { useDashboard } from '../../context/DashboardContext';
import { HazardType, MapMarker, Severity } from '../../types';

/* SVG projection: lng 60-100 -> x 0-1000, lat 5-40 -> y 0-700 */
const lngToX = (lng: number) => (lng - 60) * 25;
const latToY = (lat: number) => (40 - lat) * 20;

/* Stylised, recognisable Indian sub-continent + neighbours outline. */
const INDIA_PATH =
  'M 250,340 L 280,360 L 325,420 L 350,500 L 400,600 L 437,640 L 470,610 ' +
  'L 500,540 L 530,490 L 575,440 L 620,420 L 675,400 L 700,360 L 750,320 ' +
  'L 820,295 L 850,260 L 830,225 L 780,210 L 750,200 L 700,215 L 660,225 ' +
  'L 625,240 L 560,205 L 520,190 L 480,180 L 430,170 L 400,160 L 380,140 ' +
  'L 375,100 L 330,110 L 290,130 L 260,170 L 240,210 L 235,260 L 245,300 Z';

const SRI_LANKA_PATH =
  'M 502,610 L 520,600 L 535,612 L 540,635 L 528,665 L 510,672 L 498,650 L 495,628 Z';

const ANDAMAN_PATHS = [
  'M 815,470 L 822,475 L 820,495 L 814,500 L 812,485 Z',
  'M 818,510 L 826,515 L 824,535 L 818,540 L 815,525 Z',
  'M 822,548 L 828,552 L 826,568 L 821,570 Z',
];

const sevToColor = (s: Severity) =>
  s === Severity.CRITICAL ? '#ff6b6b' :
  s === Severity.HIGH     ? '#ffc107' :
  s === Severity.MEDIUM   ? '#64ffda' :
                            '#57cbff';

interface LayerToggles {
  Cyclone: boolean;
  Tsunami: boolean;
  HighTide: boolean;
  SafeZone: boolean;
}

const MeteorologicalMap = () => {
  const { mapMarkers } = useDashboard();
  const [hovered, setHovered] = useState<MapMarker | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [layers, setLayers] = useState<LayerToggles>({ Cyclone: true, Tsunami: true, HighTide: true, SafeZone: true });
  const [tickTime, setTickTime] = useState(new Date());
  const [layerMenuOpen, setLayerMenuOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTickTime(new Date()), 5000);
    return () => clearInterval(t);
  }, []);

  const visible = useMemo(
    () => mapMarkers.filter((m) => {
      if (m.type === HazardType.CYCLONE)   return layers.Cyclone;
      if (m.type === HazardType.TSUNAMI)   return layers.Tsunami;
      if (m.type === HazardType.HIGH_TIDE) return layers.HighTide;
      if (m.type === HazardType.SAFE_ZONE) return layers.SafeZone;
      return true;
    }),
    [mapMarkers, layers]
  );

  const renderMarker = (m: MapMarker) => {
    const x = lngToX(m.lng);
    const y = latToY(m.lat);
    const color = sevToColor(m.severity);
    const onEnter = (e: React.MouseEvent<SVGGElement>) => {
      const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
      setHoverPos({
        x: ((x / 1000) * rect.width),
        y: ((y / 700) * rect.height),
      });
      setHovered(m);
    };

    if (m.type === HazardType.CYCLONE) {
      return (
        <g key={m.id} onMouseEnter={onEnter} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx={x} cy={y} r={22} fill={color} fillOpacity={0.12} className="animate-pulse" />
          <circle cx={x} cy={y} r={14} fill={color} fillOpacity={0.22} />
          <foreignObject x={x - 9} y={y - 9} width={18} height={18}>
            <div className="animate-spin-slow" style={{ color }}>
              <Wind size={18} />
            </div>
          </foreignObject>
        </g>
      );
    }
    if (m.type === HazardType.TSUNAMI) {
      return (
        <g key={m.id} onMouseEnter={onEnter} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx={x} cy={y} r={18} fill={color} fillOpacity={0.18} className="animate-ripple" />
          <polygon
            points={`${x},${y - 9} ${x + 9},${y + 7} ${x - 9},${y + 7}`}
            fill={color}
            stroke="#fff"
            strokeWidth={1}
            className="animate-pulse"
          />
        </g>
      );
    }
    if (m.type === HazardType.HIGH_TIDE) {
      return (
        <g key={m.id} onMouseEnter={onEnter} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
          <circle cx={x} cy={y} r={12} fill={color} fillOpacity={0.22} className="animate-pulse" />
          <foreignObject x={x - 7} y={y - 7} width={14} height={14}>
            <div style={{ color }}>
              <Droplets size={14} />
            </div>
          </foreignObject>
        </g>
      );
    }
    /* Safe zone */
    return (
      <g key={m.id} onMouseEnter={onEnter} onMouseLeave={() => setHovered(null)} className="cursor-pointer">
        <circle cx={x} cy={y} r={11} fill="#22d39055" />
        <foreignObject x={x - 7} y={y - 7} width={14} height={14}>
          <div className="text-[#22d390]">
            <ShieldCheck size={14} />
          </div>
        </foreignObject>
      </g>
    );
  };

  const layerKeys: (keyof LayerToggles)[] = ['Cyclone', 'Tsunami', 'HighTide', 'SafeZone'];

  return (
    <DashboardCard
      title="Meteorological Map"
      icon={<WavesIcon size={16} />}
      className="h-full"
      actions={
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-slatealert">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan" /></span>
          LIVE
        </span>
      }
    >
      <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-800">
        <svg viewBox="0 0 1000 700" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id="oceanGrad" cx="50%" cy="50%" r="80%">
              <stop offset="0%"   stopColor="#0a192f" />
              <stop offset="60%"  stopColor="#020c1b" />
              <stop offset="100%" stopColor="#000510" />
            </radialGradient>
            <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%"   stopColor="#1d3461" />
              <stop offset="100%" stopColor="#112240" />
            </linearGradient>
            <pattern id="oceanDots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.6" fill="#64ffda" fillOpacity="0.07" />
            </pattern>
          </defs>

          <rect width="1000" height="700" fill="url(#oceanGrad)" />
          <rect width="1000" height="700" fill="url(#oceanDots)" />

          <g transform={`translate(500 350) scale(${zoom}) translate(-500 -350)`}>
            {/* Land masses */}
            <path d={INDIA_PATH}      fill="url(#landGrad)" stroke="#1d3461" strokeWidth={1} opacity={0.92} />
            <path d={SRI_LANKA_PATH}  fill="url(#landGrad)" stroke="#1d3461" strokeWidth={1} opacity={0.92} />
            {ANDAMAN_PATHS.map((p, i) => (
              <path key={i} d={p} fill="url(#landGrad)" stroke="#1d3461" strokeWidth={0.8} opacity={0.9} />
            ))}

            {/* Coastline glow */}
            <path d={INDIA_PATH} fill="none" stroke="#64ffda" strokeOpacity="0.18" strokeWidth={2} />

            {/* Geographic labels */}
            <text x="700" y="490" fill="#8892b0" fontSize="14" fontFamily="JetBrains Mono" letterSpacing="3">BAY OF BENGAL</text>
            <text x="120" y="430" fill="#8892b0" fontSize="14" fontFamily="JetBrains Mono" letterSpacing="3">ARABIAN SEA</text>
            <text x="380" y="680" fill="#8892b0" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="3">INDIAN OCEAN</text>
            <text x="320" y="200" fill="#ccd6f6" fontSize="10" fontFamily="JetBrains Mono" opacity="0.6">INDIA</text>
            <text x="498" y="700" fill="#ccd6f6" fontSize="9"  fontFamily="JetBrains Mono" opacity="0.6">SRI LANKA</text>
            <text x="838" y="500" fill="#ccd6f6" fontSize="9"  fontFamily="JetBrains Mono" opacity="0.6">ANDAMAN</text>

            {/* Grid latitude / longitude lines (subtle) */}
            {[10, 20, 30].map((lat) => (
              <line key={`lat-${lat}`} x1={0} x2={1000} y1={latToY(lat)} y2={latToY(lat)} stroke="#1d3461" strokeOpacity="0.4" strokeDasharray="3 5" />
            ))}
            {[70, 80, 90].map((lng) => (
              <line key={`lng-${lng}`} x1={lngToX(lng)} x2={lngToX(lng)} y1={0} y2={700} stroke="#1d3461" strokeOpacity="0.4" strokeDasharray="3 5" />
            ))}

            {/* Markers */}
            {visible.map(renderMarker)}
          </g>
        </svg>

        {/* Tooltip */}
        {hovered && (
          <div
            className="absolute pointer-events-none z-20 backdrop-blur-md bg-ocean-900/95 border border-neon-cyan/40 rounded-lg p-3 text-[11px] shadow-glow-cyan w-60"
            style={{
              left: Math.min(hoverPos.x + 14, 800),
              top: Math.max(hoverPos.y - 16, 8),
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-white font-bold text-[12px]">{hovered.name}</span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border" style={{ color: sevToColor(hovered.severity), borderColor: sevToColor(hovered.severity) + '88' }}>
                {hovered.severity}
              </span>
            </div>
            <div className="text-slatealert space-y-0.5 font-mono">
              <div>Type: <span className="text-white">{hovered.type}</span></div>
              <div>Coords: <span className="text-white">{hovered.lat.toFixed(2)}°, {hovered.lng.toFixed(2)}°</span></div>
              <div>Source: <span className="text-neon-cyan">{hovered.source}</span></div>
              <div>Reported: <span className="text-white">{Math.round((Date.now() - hovered.reportedAt) / 60000)} min ago</span></div>
            </div>
            <div className="mt-2 pt-2 border-t border-ocean-700/40 text-slatealert leading-snug">
              {hovered.details}
            </div>
          </div>
        )}

        {/* Top-right controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button
            onClick={() => setZoom((z) => Math.min(2, z + 0.2))}
            className="w-8 h-8 rounded-lg bg-ocean-800/80 border border-ocean-700/50 text-slatealert hover:text-neon-cyan hover:border-neon-cyan/40 flex items-center justify-center transition-all"
            aria-label="Zoom in"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
            className="w-8 h-8 rounded-lg bg-ocean-800/80 border border-ocean-700/50 text-slatealert hover:text-neon-cyan hover:border-neon-cyan/40 flex items-center justify-center transition-all"
            aria-label="Zoom out"
          >
            <ZoomOut size={14} />
          </button>
          <div className="relative">
            <button
              onClick={() => setLayerMenuOpen((o) => !o)}
              className={`w-8 h-8 rounded-lg bg-ocean-800/80 border ${layerMenuOpen ? 'border-neon-cyan/60 text-neon-cyan' : 'border-ocean-700/50 text-slatealert'} hover:text-neon-cyan hover:border-neon-cyan/40 flex items-center justify-center transition-all`}
              aria-label="Layers"
            >
              <Layers size={14} />
            </button>
            {layerMenuOpen && (
              <div className="absolute right-10 top-0 w-44 bg-ocean-800/95 border border-ocean-700/50 rounded-lg p-2 backdrop-blur-md shadow-xl">
                <div className="text-[9px] uppercase tracking-widest text-slatealert px-1 pb-1.5">Layers</div>
                {layerKeys.map((k) => (
                  <label key={k} className="flex items-center justify-between px-2 py-1.5 text-[11px] hover:bg-ocean-700/40 rounded cursor-pointer">
                    <span className="text-white">{k === 'HighTide' ? 'High Tide' : k === 'SafeZone' ? 'Safe Zone' : k}</span>
                    <input
                      type="checkbox"
                      checked={layers[k]}
                      onChange={(e) => setLayers({ ...layers, [k]: e.target.checked })}
                      className="accent-neon-cyan"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom-left timestamp */}
        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slatealert flex items-center gap-2 bg-ocean-900/80 border border-ocean-700/40 rounded px-2 py-1">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-neon-cyan" />
          </span>
          Last updated: {tickTime.toLocaleTimeString('en-IN', { hour12: false })} IST
        </div>

        {/* Legend */}
        <div className="absolute bottom-3 right-3 bg-ocean-900/85 border border-ocean-700/40 rounded-lg px-2.5 py-2 text-[10px] space-y-1 backdrop-blur-md">
          <div className="flex items-center gap-2 text-slatealert"><span className="w-2 h-2 rounded-full bg-neon-coral animate-pulse" />Critical</div>
          <div className="flex items-center gap-2 text-slatealert"><span className="w-2 h-2 rounded-full bg-neon-amber" />High</div>
          <div className="flex items-center gap-2 text-slatealert"><span className="w-2 h-2 rounded-full bg-neon-cyan" />Medium</div>
          <div className="flex items-center gap-2 text-slatealert"><span className="w-2 h-2 rounded-full bg-[#22d390]" />Safe Zone</div>
        </div>
      </div>
    </DashboardCard>
  );
};

export default MeteorologicalMap;
