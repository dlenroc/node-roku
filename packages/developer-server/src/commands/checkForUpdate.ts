import type { Executor } from '../Executor.ts';
import { executePluginSoftwareUpdateCommand } from '../internal/executePluginSoftwareUpdateCommand.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Check for a software update.
 *
 * The device may install the update and reboot if one is available.
 */
export async function checkForUpdate<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<void> {
  await executePluginSoftwareUpdateCommand(ctx, 'CheckUpdate', config);
}
