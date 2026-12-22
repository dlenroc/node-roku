import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

export interface ChannelPerformance extends Success {
  timestamp: number;
  plugin: {
    id: AppId;
    'cpu-percent'?: {
      'duration-seconds': number;
      user: number;
      sys: number;
    };
    'proc-stat'?: {
      utime: number;
      stime: number;
      cutime: number;
      cstime: number;
      minflt: number;
      majflt: number;
      cminflt: number;
      cmajflt: number;
      starttime: number;
      state: string;
      'clk-tck': number;
    };
    memory: {
      used: number;
      res: number;
      anon: number;
      swap: number;
      file: number;
      shared: number;
      limit: number;
    };
  };
}
