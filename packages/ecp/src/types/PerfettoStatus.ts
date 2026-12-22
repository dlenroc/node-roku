import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface PerfettoStatus extends Success {
  'enabled-channels': { channel: AppId[] };
  'application-already-started': boolean;
  timestamp: number;
  'timestamp-end': number;
}
