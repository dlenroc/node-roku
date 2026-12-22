import type { Success } from './Success.ts';

export interface PerfettoHeapGraphStatus extends Success {
  timestamp: number;
  'timestamp-end': number;
}
