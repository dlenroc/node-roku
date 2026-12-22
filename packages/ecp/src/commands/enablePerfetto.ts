import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AppId } from '../types/AppId.ts';
import type { Failure } from '../types/Failure.ts';
import type { PerfettoStatus } from '../types/PerfettoStatus.ts';

/**
 * Enables Perfetto tracing for an app until the device is rebooted.
 *
 * The trace is streamed over the `ws://<ip>:8060/perfetto-session` WebSocket.
 */
export async function enablePerfetto<Context extends Executor>(
  ctx: Context,
  payload: { appId: AppId },
  config?: Config<Context>
): Promise<Failure | PerfettoStatus> {
  const response = await execute(
    ctx,
    `perfetto/enable/${payload.appId}`,
    undefined,
    config
  );
  return parse(await response.text(), {
    isArray: (tagName) => tagName === 'channel',
  });
}
