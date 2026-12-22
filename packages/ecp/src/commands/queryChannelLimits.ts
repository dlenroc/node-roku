import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AppId } from '../types/AppId.ts';
import type { ChannelLimits } from '../types/ChannelLimits.ts';
import type { Failure } from '../types/Failure.ts';

/**
 * Returns the memory limits of an app.
 */
export async function queryChannelLimits<Context extends Executor>(
  ctx: Context,
  payload: { appId: AppId },
  config?: Config<Context>
): Promise<Failure | ChannelLimits> {
  const response = await execute(
    ctx,
    `query/chanlimits/${payload.appId}`,
    undefined,
    config
  );
  return parse(await response.text());
}
