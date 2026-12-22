import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';

export async function getAppUI<Context extends Executor>(
  ctx: Context,
  payload?: { fields?: Record<string, string[]> },
  config?: Config<Context>
): Promise<string> {
  const response = await execute(
    ctx,
    { method: 'GET', path: 'app-ui', params: payload },
    config
  );
  const xml = await response.text();

  // The device does not escape line breaks and tabs in attribute values,
  // XML parsers replace such characters with spaces.
  return xml.trim().replace(/[\t\n\r]/g, (it) => `&#${it.charCodeAt(0)};`);
}
