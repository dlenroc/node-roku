import type { Executor } from '../Executor.ts';
import { executePluginInstallCommand } from '../internal/executePluginInstallCommand.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Delete sideloaded component library.
 */
export async function deleteComponentLibrary<Context extends Executor>(
  ctx: Context,
  payload: {
    /**
     * Library name, see `archiveFileName` returned by `getPackages`.
     */
    fileName: string;
  },
  config?: Config<Context>
): Promise<void> {
  await executePluginInstallCommand(
    ctx,
    {
      mysubmit: 'Delete',
      app_type: 'dcl',
      fileName: payload.fileName,
      archive: '',
    },
    config
  );
}
