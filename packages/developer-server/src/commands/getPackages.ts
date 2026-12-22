import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import type { Package } from '../types/Package.ts';

/**
 * Returns sideloaded channel and component libraries.
 */
export async function getPackages<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<Package[]> {
  const body = await execute(ctx, 'plugin_install?dcl_enabled=1', {
    ...config!,
    method: 'GET',
  });
  const packages = body.match(/"packages":(\[.*?\])\}'\)/)?.[1];
  return packages ? JSON.parse(packages.replace(/\\(.)/g, '$1')) : [];
}
