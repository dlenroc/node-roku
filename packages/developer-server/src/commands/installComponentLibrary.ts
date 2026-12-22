import type { Executor } from '../Executor.ts';
import { executePluginInstallCommand } from '../internal/executePluginInstallCommand.js';
import type { Config } from '../internal/types.d.ts';

/**
 * Sideload a component library from a zip file.
 */
export async function installComponentLibrary<Context extends Executor>(
  ctx: Context,
  payload: {
    /**
     * The content of the zip file to install.
     */
    content: Exclude<ConstructorParameters<typeof Blob>[0][0], string>;

    /**
     * Name used to identify the library on the device, e.g. `library.zip`.
     */
    fileName: string;
  },
  config?: Config<Context>
): Promise<void> {
  await executePluginInstallCommand(
    ctx,
    {
      mysubmit: 'Install',
      app_type: 'dcl',
      archive: new File([new Blob([payload.content])], payload.fileName),
    },
    config
  );
}
