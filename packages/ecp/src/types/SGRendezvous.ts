import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface SGRendezvous extends Success {
  data: {
    'tracking-enabled': boolean;
    'plugin-id'?: AppId;
    'plugin-title'?: string;
    'drop-count'?: number;
    count?: number;
    item?: {
      id: number;
      'start-tm': number;
      'end-tm': number;
      'line-number': number;
      file: string;
    }[];
  };
  timestamp: number;
}
