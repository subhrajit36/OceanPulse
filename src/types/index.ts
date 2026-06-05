export enum Severity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

export enum IncidentSource {
  TWITTER = 'Twitter',
  REDDIT = 'Reddit',
  APP = 'App',
  WEB = 'Web',
  SATELLITE = 'Satellite',
  CROWDSOURCED = 'Crowdsourced',
}

export enum ReliefType {
  RESCUE = 'Rescue',
  FOOD = 'Food',
  MEDICAL = 'Medical',
  SHELTER = 'Shelter',
}

export enum NotificationChannel {
  TWILIO_SMS = 'Twilio SMS',
  WHATSAPP = 'WhatsApp',
  FCM = 'Firebase FCM',
}

export enum HazardType {
  CYCLONE = 'Cyclone',
  TSUNAMI = 'Tsunami',
  HIGH_TIDE = 'HighTide',
  SAFE_ZONE = 'SafeZone',
  FLOOD = 'Flood',
  LANDSLIDE = 'Landslide',
}

export type SystemStatus = 'CONNECTED' | 'DEGRADED' | 'OFFLINE';
export type ReliefStatus = 'Pending' | 'Dispatched' | 'Resolved';
export type DispatchStatus = 'Delivered' | 'Failed' | 'Pending';

export interface Incident {
  id: string;
  source: IncidentSource;
  severity: Severity;
  location: { lat: number; lng: number; district: string };
  message: string;
  timestamp: number;
  confidence: number;
  verified: boolean;
  username: string;
  language?: string;
}

export interface MapMarker {
  id: string;
  type: HazardType;
  name: string;
  lat: number;
  lng: number;
  severity: Severity;
  source: IncidentSource;
  reportedAt: number;
  details: string;
}

export interface ReliefRequest {
  id: string;
  type: ReliefType;
  priority: Severity;
  location: { lat: number; lng: number; name: string };
  count: number;
  status: ReliefStatus;
  requestedAt: number;
  requesterId: string;
  notes: string;
}

export interface NotificationDispatch {
  id: string;
  channel: NotificationChannel;
  recipientCount: number;
  message: string;
  status: DispatchStatus;
  sentAt: number;
}

export interface NLPCluster {
  hazardType: string;
  twitterScore: number;
  appScore: number;
  confidence: number;
}

export interface TickerAlert {
  text: string;
  severity: Severity;
  icon: string;
}
