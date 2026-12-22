import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.ts';
import type { AppId } from '../types/AppId.ts';

export async function exitApp<Context extends Executor>(
  ctx: Context,
  payload: {
    appId: AppId;
    /**
     * Terminate the app even if it supports Instant Resume, instead of
     * suspending it. Defaults to false.
     */
    terminate?: boolean;
  },
  config?: Config<Context>
): Promise<boolean> {
  const response = await execute(
    ctx,
    `exit-app/${payload.appId}${payload.terminate ? '/true' : ''}`,
    undefined,
    config
  );
  await response.body?.cancel();
  return response.status === 200;
}
