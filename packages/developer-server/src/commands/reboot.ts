import type { Executor } from '../Executor.ts';
import { executePluginSoftwareUpdateCommand } from '../internal/executePluginSoftwareUpdateCommand.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Reboot the device.
 */
export async function reboot<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<void> {
  await executePluginSoftwareUpdateCommand(ctx, 'Reboot', config);
}
