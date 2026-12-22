import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Returns the sideloaded app as a zip archive.
 */
export async function queryAppSources<Context extends Executor>(
  ctx: Context,
  payload?: {
    /**
     * Exclude binary files such as images. Defaults to false.
     */
    excludeBinaries?: boolean;
  },
  config?: Config<Context>
): Promise<ArrayBuffer> {
  const response = await execute(
    ctx,
    'query/app-sources/dev',
    payload?.excludeBinaries
      ? { 'source-filter': 'exclude-binaries-by-name' }
      : undefined,
    config
  );
  return response.arrayBuffer();
}
