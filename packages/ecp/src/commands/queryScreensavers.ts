import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { Screensaver } from '../types/Screensaver.ts';

/**
 * Returns installed screensavers.
 */
export async function queryScreensavers<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<Screensaver[]> {
  const response = await execute(ctx, 'query/screensavers', undefined, config);
  return parse(await response.text(), { array: true, textNodeName: 'name' });
}
