import { useState } from 'react';
import { Send, MessageSquare, Bell } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import { useDashboard } from '../../context/DashboardContext';
import { NotificationChannel } from '../../types';

type Threshold = 'CRITICAL' | 'HIGH+' | 'ALL';

const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
  <button
    onClick={() => onChange(!checked)}
    className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${checked ? 'bg-neon-cyan' : 'bg-ocean-700/70'}`}
    aria-pressed={checked}
  >
    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${checked ? 'left-[22px]' : 'left-0.5'}`} />
  </button>
);

const statusColor = (s: string) =>
  s === 'Delivered' ? 'text-neon-cyan'
  : s === 'Failed'  ? 'text-neon-coral'
  :                   'text-neon-amber';

const channelIcon = (c: NotificationChannel) => {
  if (c === NotificationChannel.TWILIO_SMS) return <MessageSquare size={11} />;
  if (c === NotificationChannel.WHATSAPP)   return <MessageSquare size={11} />;
  return <Bell size={11} />;
};

const relTime = (t: number) => {
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m ago`;
};

const AlertConsole = () => {
  const { alertsEnabled, setAlertsEnabled, dispatches } = useDashboard();
  const [twilioThreshold, setTwilioThreshold] = useState<Threshold>('HIGH+');
  const [fcmThreshold, setFcmThreshold] = useState<Threshold>('CRITICAL');

  return (
    <DashboardCard
      title="Alert Console"
      icon={<Send size={16} />}
      className="h-full"
      actions={<span className="text-[10px] font-mono text-slatealert">Multi-channel dispatch</span>}
    >
      <div className="grid grid-cols-2 gap-2 p-3 shrink-0">
        {/* Twilio / WhatsApp */}
        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white"><MessageSquare size={12} />Twilio · WhatsApp</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className={`w-1.5 h-1.5 rounded-full ${alertsEnabled.twilio ? 'bg-neon-cyan animate-pulse' : 'bg-slatealert'}`} />
                <span className={`text-[10px] font-mono ${alertsEnabled.twilio ? 'text-neon-cyan' : 'text-slatealert'}`}>
                  {alertsEnabled.twilio ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
            </div>
            <Toggle checked={alertsEnabled.twilio} onChange={(v) => setAlertsEnabled({ ...alertsEnabled, twilio: v })} />
          </div>
          <div className="text-[10px] text-slatealert font-mono space-y-0.5">
            <div>247 SMS sent today</div>
            <div className="opacity-70">Endpoint: api.twilio.com/v3/messages</div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-widest text-slatealert mb-1">Severity Threshold</div>
            <div className="flex gap-1">
              {(['CRITICAL', 'HIGH+', 'ALL'] as Threshold[]).map((t) => (
                <label key={t} className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded border cursor-pointer transition-all ${twilioThreshold === t ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/10' : 'border-ocean-700/40 text-slatealert hover:text-white'}`}>
                  <input type="radio" name="twth" checked={twilioThreshold === t} onChange={() => setTwilioThreshold(t)} className="accent-neon-cyan w-2.5 h-2.5" />
                  {t}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Firebase FCM */}
        <div className="bg-ocean-900/40 border border-ocean-700/40 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white"><Bell size={12} />Firebase FCM</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className={`w-1.5 h-1.5 rounded-full ${alertsEnabled.fcm ? 'bg-neon-cyan animate-pulse' : 'bg-slatealert'}`} />
                <span className={`text-[10px] font-mono ${alertsEnabled.fcm ? 'text-neon-cyan' : 'text-slatealert'}`}>
                  {alertsEnabled.fcm ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
            </div>
            <Toggle checked={alertsEnabled.fcm} onChange={(v) => setAlertsEnabled({ ...alertsEnabled, fcm: v })} />
          </div>
          <div className="text-[10px] text-slatealert font-mono space-y-0.5">
            <div>1,893 push notifications delivered</div>
            <div className="opacity-70">Endpoint: fcm.googleapis.com/v1/send</div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-widest text-slatealert mb-1">Severity Threshold</div>
            <div className="flex gap-1">
              {(['CRITICAL', 'HIGH+', 'ALL'] as Threshold[]).map((t) => (
                <label key={t} className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded border cursor-pointer transition-all ${fcmThreshold === t ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/10' : 'border-ocean-700/40 text-slatealert hover:text-white'}`}>
                  <input type="radio" name="fcmth" checked={fcmThreshold === t} onChange={() => setFcmThreshold(t)} className="accent-neon-cyan w-2.5 h-2.5" />
                  {t}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dispatch log */}
      <div className="px-3 pb-3 flex-1 min-h-0 flex flex-col">
        <div className="text-[10px] uppercase tracking-widest text-slatealert mb-1.5 px-1">Recent Dispatches</div>
        <div className="flex-1 overflow-auto scrollbar-thin border border-ocean-700/40 rounded-lg">
          <table className="w-full text-[10px] font-mono">
            <thead className="sticky top-0 bg-ocean-900/95 backdrop-blur-md">
              <tr className="text-slatealert text-left">
                <th className="px-2 py-1.5 font-medium">Time</th>
                <th className="px-2 py-1.5 font-medium">Channel</th>
                <th className="px-2 py-1.5 font-medium text-right">Recipients</th>
                <th className="px-2 py-1.5 font-medium">Message</th>
                <th className="px-2 py-1.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {dispatches.map((d) => (
                <tr key={d.id} className="border-t border-ocean-700/30 hover:bg-ocean-800/40 transition-colors">
                  <td className="px-2 py-1.5 text-slatealert whitespace-nowrap">{relTime(d.sentAt)}</td>
                  <td className="px-2 py-1.5 text-white whitespace-nowrap"><span className="inline-flex items-center gap-1">{channelIcon(d.channel)}{d.channel}</span></td>
                  <td className="px-2 py-1.5 text-neon-cyan text-right">{d.recipientCount.toLocaleString('en-IN')}</td>
                  <td className="px-2 py-1.5 text-slatealert max-w-[180px] truncate" title={d.message}>{d.message}</td>
                  <td className={`px-2 py-1.5 ${statusColor(d.status)} font-semibold whitespace-nowrap`}>● {d.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardCard>
  );
};

export default AlertConsole;
