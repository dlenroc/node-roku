import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';

/**
 * @deprecated Removed in Roku OS 12.0.
 */
export async function search<Context extends Executor>(
  ctx: Context,
  payload: Record<string, unknown>,
  config?: Config<Context>
): Promise<void> {
  const response = await execute(ctx, 'search/browse', payload, config);
  await response.body?.cancel();
}
