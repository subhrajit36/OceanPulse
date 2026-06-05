import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { Incident, MapMarker, SystemStatus, ReliefRequest, NotificationDispatch } from '../types';
import { initialIncidents, initialMapMarkers, initialReliefRequests, initialDispatches } from '../data/mockData';

export type MobileTab = 'map' | 'feed' | 'ai' | 'alerts' | 'relief';

interface DashboardContextType {
  activePage: string;
  setActivePage: (p: string) => void;
  incidents: Incident[];
  setIncidents: Dispatch<SetStateAction<Incident[]>>;
  mapMarkers: MapMarker[];
  setMapMarkers: Dispatch<SetStateAction<MapMarker[]>>;
  reliefRequests: ReliefRequest[];
  setReliefRequests: Dispatch<SetStateAction<ReliefRequest[]>>;
  dispatches: NotificationDispatch[];
  setDispatches: Dispatch<SetStateAction<NotificationDispatch[]>>;
  alertsEnabled: { twilio: boolean; fcm: boolean };
  setAlertsEnabled: Dispatch<SetStateAction<{ twilio: boolean; fcm: boolean }>>;
  selectedIncident: Incident | null;
  setSelectedIncident: (i: Incident | null) => void;
  selectedRelief: ReliefRequest | null;
  setSelectedRelief: (r: ReliefRequest | null) => void;
  systemStatus: SystemStatus;
  setSystemStatus: (s: SystemStatus) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (c: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (o: boolean) => void;
  mobileTab: MobileTab;
  setMobileTab: (t: MobileTab) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const [activePage, setActivePage] = useState('Dashboard');
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [mapMarkers, setMapMarkers] = useState<MapMarker[]>(initialMapMarkers);
  const [reliefRequests, setReliefRequests] = useState<ReliefRequest[]>(initialReliefRequests);
  const [dispatches, setDispatches] = useState<NotificationDispatch[]>(initialDispatches);
  const [alertsEnabled, setAlertsEnabled] = useState({ twilio: true, fcm: true });
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedRelief, setSelectedRelief] = useState<ReliefRequest | null>(null);
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('CONNECTED');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('map');

  return (
    <DashboardContext.Provider value={{
      activePage, setActivePage,
      incidents, setIncidents,
      mapMarkers, setMapMarkers,
      reliefRequests, setReliefRequests,
      dispatches, setDispatches,
      alertsEnabled, setAlertsEnabled,
      selectedIncident, setSelectedIncident,
      selectedRelief, setSelectedRelief,
      systemStatus, setSystemStatus,
      sidebarCollapsed, setSidebarCollapsed,
      mobileSidebarOpen, setMobileSidebarOpen,
      mobileTab, setMobileTab,
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
};
