import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { Theme } from '../types/Theme.ts';

/**
 * Returns installed themes.
 */
export async function queryThemes<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<Theme[]> {
  const response = await execute(ctx, 'query/themes', undefined, config);
  return parse(await response.text(), { array: true, textNodeName: 'name' });
}
