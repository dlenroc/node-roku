import type { AppId } from './AppId.ts';
import type { AppObjectCounts } from './AppObjectCounts.ts';
import type { Success } from './Success.ts';

export interface AppObjectCountGroups extends Success {
  timestamp: number;
  'channel-id': AppId;
  'channel-title': string;
  'channel-version': string;
  'objects-counts': {
    totals: AppObjectCounts['objects'];
    groups: {
      group: (AppObjectCounts['objects'] & {
        name: string;
        'thread-id': string;
      })[];
    };
  };
}
