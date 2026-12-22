import { connect } from 'node:net';
import { Readable } from 'node:stream';
import { DebugServerError } from './DebugServerError.js';
import type { DebugServerExecutorOptions } from './DebugServerExecutorOptions.ts';
import type { Executor } from './Executor.ts';

export class DebugServerExecutor
  implements Executor<DebugServerExecutorOptions>
{
  #hostname: string;
  #port: number;
  #signal?: AbortSignal;

  constructor(options: {
    hostname: string;
    port: number;
    signal?: AbortSignal;
  }) {
    this.#hostname = options.hostname;
    this.#port = options.port;
    this.#signal = options.signal!;
  }

  async execute(
    command: string,
    config?: DebugServerExecutorOptions
  ): Promise<string> {
    const signal =
      this.#signal && config?.signal
        ? // @ts-ignore TS2339: Property 'any' does not exist on type 'typeof AbortSignal'.
          AbortSignal.any([this.#signal, config.signal])
        : this.#signal || config?.signal;

    const targetCommand =
      config?.target === undefined ? undefined : `target ${config.target}`;

    const socket = connect(
      {
        host: this.#hostname,
        port: this.#port,
        ...(signal && { signal }),
      },
      () => {
        socket.write(
          `${targetCommand ? `${targetCommand}\n` : ''}${command}\nq\n`
        );
      }
    );

    const response = await new Response(Readable.toWeb(socket)).text();
    const result = response.replaceAll('\r\n', '\n');

    let start = result.indexOf('\n>') + 2;

    if (targetCommand) {
      const end = result.indexOf('\n>', start);
      const output = result.slice(start, end).trim();

      if (end === -1 || !/^\s*\*\s*\[\d+\]/m.test(output)) {
        throw new DebugServerError({ command: targetCommand, output });
      }

      start = end + 2;
    }

    return result.slice(start, result.lastIndexOf('\n>')).trim();
  }
}
