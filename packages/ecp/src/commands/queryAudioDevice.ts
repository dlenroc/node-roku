import type { Executor } from '../Executor.ts';
import { execute } from '../internal/execute.js';
import type { Config } from '../internal/types.d.ts';
import parse from '../internal/xml.js';
import type { AudioDevice } from '../types/AudioDevice.ts';

/**
 * Returns audio capabilities, destinations and volume.
 */
export async function queryAudioDevice<Context extends Executor>(
  ctx: Context,
  config?: Config<Context>
): Promise<AudioDevice> {
  const response = await execute(ctx, 'query/audio-device', undefined, config);
  return parse(await response.text(), {
    isArray: (tagName) => tagName === 'destination',
  });
}
