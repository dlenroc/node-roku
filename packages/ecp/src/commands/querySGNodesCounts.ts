import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AppId } from '../types/AppId.ts';
import type { Failure } from '../types/Failure.ts';
import type { SGNodesCounts } from '../types/SGNodesCounts.ts';

/**
 * Returns the number of SceneGraph nodes and their memory usage by type.
 */
export async function querySGNodesCounts<Context extends Executor>(
  ctx: Context,
  payload?: { appId?: AppId },
  config?: Config<Context>
): Promise<Failure | SGNodesCounts> {
  const response = await execute(
    ctx,
    `query/sgnodes/counts${payload?.appId ? `/${payload.appId}` : ''}`,
    undefined,
    config
  );
  return parse(await response.text(), {
    isArray: (tagName) => tagName === 'node',
  });
}
