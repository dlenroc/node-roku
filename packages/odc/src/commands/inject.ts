import injectODC from '../internal/injector.js';

export async function inject(
  app: ArrayBuffer,
  options?: {
    /**
     * Port used by the injected server. Defaults to 8062.
     */
    port?: number;
  }
): Promise<ArrayBuffer> {
  return await injectODC(app, options);
}
