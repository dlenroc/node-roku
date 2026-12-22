import type { AppId } from './AppId.ts';

export interface Failure {
  status: 'FAILED';
  error: string;
  'app-id'?: AppId;
}
