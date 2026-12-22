import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AppId } from '../types/AppId.ts';
import type { Failure } from '../types/Failure.ts';
import type { PerfettoHeapGraphStatus } from '../types/PerfettoHeapGraphStatus.ts';

/**
 * Adds a heap graph to the current Perfetto trace.
 *
 * Requires a running app with tracing enabled and an open trace WebSocket.
 */
export async function triggerPerfettoHeapGraph<Context extends Executor>(
  ctx: Context,
  payload: { appId: AppId },
  config?: Config<Context>
): Promise<Failure | PerfettoHeapGraphStatus> {
  const response = await execute(
    ctx,
    `perfetto/heapgraph/trigger/${payload.appId}`,
    undefined,
    config
  );
  return parse(await response.text());
}
