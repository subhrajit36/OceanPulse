import MeteorologicalMap from '../components/map/MeteorologicalMap';
import CrowdsourcedFeed from '../components/feed/CrowdsourcedFeed';
import AIAnalyticsPanel from '../components/analytics/AIAnalyticsPanel';
import AlertConsole from '../components/alerts/AlertConsole';
import ReliefRequestMap from '../components/requests/ReliefRequestMap';
import { useLiveIncidentFeed } from '../hooks/useLiveIncidentFeed';
import { useDashboard } from '../context/DashboardContext';

const Dashboard = () => {
  useLiveIncidentFeed(3000);
  const { mobileTab } = useDashboard();

  return (
    <>
      {/* Desktop / large-tablet grid (lg+) */}
      <div className="hidden lg:grid grid-cols-12 auto-rows-min gap-4 pb-4">
        <div className="col-span-12 xl:col-span-7 h-[460px]"><MeteorologicalMap /></div>
        <div className="col-span-12 xl:col-span-5 h-[460px]"><CrowdsourcedFeed /></div>
        <div className="col-span-12 lg:col-span-6 xl:col-span-5 h-[440px]"><AIAnalyticsPanel /></div>
        <div className="col-span-12 lg:col-span-6 xl:col-span-4 h-[440px]"><AlertConsole /></div>
        <div className="col-span-12 xl:col-span-3 h-[440px]"><ReliefRequestMap /></div>
      </div>

      {/* Mobile single-widget viewport, driven by mobileTab */}
      <div className="lg:hidden h-[calc(100dvh-9rem)] min-h-[440px]">
        {mobileTab === 'map'    && <MeteorologicalMap />}
        {mobileTab === 'feed'   && <CrowdsourcedFeed />}
        {mobileTab === 'ai'     && <AIAnalyticsPanel />}
        {mobileTab === 'alerts' && <AlertConsole />}
        {mobileTab === 'relief' && <ReliefRequestMap />}
      </div>
    </>
  );
};

export default Dashboard;
