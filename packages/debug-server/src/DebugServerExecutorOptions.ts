export interface DebugServerExecutorOptions {
  signal?: AbortSignal;

  /**
   * Id or name of the target that should execute the command, see `getTargets`.
   *
   * Apps running in their own process must be targeted explicitly
   * in order to use commands like `loaded_textures` and `sgperf`.
   */
  target?: number | string;
}
