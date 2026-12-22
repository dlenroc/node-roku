import {
  DebugServerError,
  DebugServerExecutor,
} from '@dlenroc/roku-debug-server';
import assert from 'node:assert';
import { once } from 'node:events';
import { createServer, type AddressInfo, type Server } from 'node:net';
import { after, before, describe, it } from 'node:test';

describe('DebugServerExecutor', () => {
  let server: Server;
  let executor: DebugServerExecutor;

  before(async () => {
    server = createServer((socket) => {
      let input = '';
      let target = 0;

      socket.write('X000 (Roku Express - 16.0.4.853)\r\n>');
      socket.on('data', (data) => {
        const lines = (input += data).split('\n');
        input = lines.pop()!;

        for (const line of lines) {
          if (line === 'q') {
            socket.end();
          } else if (line === 'target 2') {
            target = 2;
            socket.write('  [0] main\r\n* [2] App\r\n>');
          } else if (line.startsWith('target ')) {
            socket.write(`No such ${line}\r\n>`);
          } else {
            socket.write(`${line} on ${target}\r\n>`);
          }
        }
      });
    }).listen(0, '127.0.0.1');
    await once(server, 'listening');

    const { port } = server.address() as AddressInfo;
    executor = new DebugServerExecutor({ hostname: '127.0.0.1', port });
  });

  after(() => server.close());

  it('execute command', async () => {
    assert.strictEqual(await executor.execute('free'), 'free on 0');
  });

  it('normalize line endings', async () => {
    const result = await executor.execute('a\r\nb');
    assert.strictEqual(result.includes('\r\n'), false);
  });

  it('execute command on target', async () => {
    const result = await executor.execute('free', { target: 2 });
    assert.strictEqual(result, 'free on 2');
  });

  it('throws if target does not exist', async () => {
    const result = executor.execute('free', { target: 99 });
    await assert.rejects(result, DebugServerError);
  });
});
