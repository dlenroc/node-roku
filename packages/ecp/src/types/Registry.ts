import type { AppId } from './AppId.ts';
import type { Success } from './Success.ts';

type ArrayOrSingle<T> = T | T[];

export interface Registry extends Success {
  registry: {
    'dev-id': string;
    plugins: ArrayOrSingle<AppId> | string;
    'max-file-size'?: number;
    'space-available': number;
    /**
     * Empty string if the registry is empty.
     */
    sections:
      | ''
      | {
          section: ArrayOrSingle<{
            name: string;
            items: '' | { item: ArrayOrSingle<{ key: string; value: string }> };
          }>;
        };
  };
}
