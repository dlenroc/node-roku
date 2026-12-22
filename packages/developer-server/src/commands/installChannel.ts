import type { Executor } from '../Executor.ts';
import { executePluginInstallCommand } from '../internal/executePluginInstallCommand.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Sideload a channel from a zip file.
 */
export async function installChannel<Context extends Executor>(
  ctx: Context,
  payload: {
    /**
     * The content of the zip file to install.
     */
    content: Exclude<ConstructorParameters<typeof Blob>[0][0], string>;

    /**
     * Use squashfs instead of zip. Defaults to false.
     */
    useSquashfs?: Boolean;

    /**
     * Enable the socket based BrightScript {@link https://developer.roku.com/en-ca/docs/developer-program/debugging/socket-based-debugger.md | debug protocol}. Defaults to false.
     *
     * On Roku OS 16 the debugger port is opened only if `remoteDebugConnectEarly` is also enabled.
     */
    remoteDebug?: boolean;

    /**
     * Enable the socket based BrightScript {@link https://developer.roku.com/en-ca/docs/developer-program/debugging/socket-based-debugger.md | debug protocol} early to catch compile errors. Defaults to false.
     */
    remoteDebugConnectEarly?: boolean;

    /**
     * Launch the channel after installation. Defaults to true.
     */
    autoLaunch?: boolean;

    /**
     * Wait for a JavaScript debugger on every launch of a RSG 2.0 (TypeScript) channel, until it is reinstalled. Has no effect on BrightScript channels. Defaults to false.
     *
     * The debugger can be found at `http://<ip>:9999/json/list` while the channel is running, even if this option is not set.
     */
    inspect?: boolean;
  },
  config?: Config<Context>
): Promise<void> {
  await executePluginInstallCommand(
    ctx,
    {
      mysubmit: 'Install' + (payload.useSquashfs ? ' with squashfs' : ''),
      archive: new Blob([payload.content]),
      ...(payload.remoteDebug && { remotedebug: '1' }),
      ...(payload.remoteDebugConnectEarly && {
        remotedebug_connect_early: '1',
      }),
      ...(payload.autoLaunch === false && { dev_autolaunch: '0' }),
      ...(payload.inspect && { inspect: '1' }),
    },
    config
  );
}
