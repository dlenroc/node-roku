import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import type { Target } from '../types/Target.ts';

const pattern =
  /^[ \t]*(?<selected>\*)?[ \t]*\[(?<id>\d+)\][ \t]+(?<name>.+?)\s*$/gm;

/**
 * Returns command execution targets.
 */
export async function getTargets<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<Target[]> {
  const [results] = await execute(ctx, 'target list', [pattern], config);
  return results.map((match: any) => ({
    id: +match.groups!.id,
    name: match.groups!.name,
    selected: !!match.groups!.selected,
  }));
}
