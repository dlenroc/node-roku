import type { Executor } from '../Executor.ts';
import { execute } from './execute.js';
import { toFormData } from './toFormData.js';
import type { Config } from './types.d.ts';

export function executePluginSoftwareUpdateCommand<Context extends Executor>(
  ctx: Context,
  command: string,
  config?: Config<Context>
): Promise<string> {
  return execute(ctx, 'plugin_swup', {
    ...config!,
    method: 'POST',
    body: toFormData({ mysubmit: command }),
  });
}
