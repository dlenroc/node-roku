import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface AppObjectCounts extends Success {
  timestamp?: number;
  'channel-id': AppId;
  'channel-title': string;
  'channel-version': string;
  objects: {
    'objects-count': number;
    'objects-num-bytes-physical'?: number;
    'objects-num-bytes-logical'?: number;
    objects: {
      object: {
        type: string;
        subtype?: string;
        count: number;
        'num-bytes-physical'?: number;
        'num-bytes-logical'?: number;
      }[];
    };
  };
}
