import type { AppId } from './AppId.ts';

export interface MediaInfo {
  error: boolean;
  state:
    | 'none'
    | 'startup'
    | 'open'
    | 'buffer'
    | 'play'
    | 'pause'
    | 'stop'
    | 'close';
  decoder_state?: string;
  is_live?: unknown;
  status_message?: string;
  position?: string;
  duration?: string;
  plugin?: {
    id: AppId | 'native-ui';
    name: string;
    bandwidth?: string;
  };
  format?: {
    audio: string;
    captions: string;
    container?: string;
    drm: string;
    video: string;
    video_res?: string;
  };
  buffering?: {
    max: number;
    target: number;
    current: number;
  };
  new_stream?: {
    speed: string;
  };
  stream_segment?: {
    bitrate: number;
    media_sequence: number;
    segment_type: string;
    width?: number;
    height?: number;
    time: number;
  };
}
