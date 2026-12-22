import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface SGNodesCounts extends Success {
  timestamp: number;
  'channel-id': AppId;
  'channel-title': string;
  'channel-version': string;
  'sg-nodes': {
    'nodes-count': number;
    'nodes-num-bytes-static': number;
    nodes: {
      node: {
        type: string;
        count: number;
        'num-bytes-static': number;
      }[];
    };
  };
}
