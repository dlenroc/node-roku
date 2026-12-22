import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface ChannelLimits extends Success {
  'channel-id': AppId;
  /**
   * Memory limit in bytes while the app is in the foreground.
   */
  'foreground-memory-limit': number;
  /**
   * Memory limit in bytes while the app is in the background.
   */
  'background-memory-limit': number;
  timestamp: number;
}
