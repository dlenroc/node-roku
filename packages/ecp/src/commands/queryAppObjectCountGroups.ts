import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AppId } from '../types/AppId.ts';
import type { AppObjectCountGroups } from '../types/AppObjectCountGroups.ts';
import type { Failure } from '../types/Failure.ts';

/**
 * Returns object counts for the app and for each of its threads.
 */
export async function queryAppObjectCountGroups<Context extends Executor>(
  ctx: Context,
  payload: { appId: AppId },
  config?: Config<Context>
): Promise<Failure | AppObjectCountGroups> {
  const response = await execute(
    ctx,
    `query/app-object-counts/${payload.appId}`,
    { format: 'app-and-group-totals' },
    config
  );
  return parse(await response.text(), {
    isArray: (tagName) => tagName === 'object' || tagName === 'group',
  });
}
