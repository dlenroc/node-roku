export interface AudioDevice {
  capabilities: { 'all-destinations': string };
  global: {
    muted: boolean;
    volume: number;
    'destination-list': string;
  };
  destinations: {
    destination: { name: string; muted: boolean; volume: number }[];
  };
  'mobile-sas'?: { 'min-version': number; 'max-version': number };
  'rtp-info'?: {
    'rtp-address': string;
    'rtcp-port': number;
    'current-buffer-delay-us': number;
    'client-versions': string;
  };
}
