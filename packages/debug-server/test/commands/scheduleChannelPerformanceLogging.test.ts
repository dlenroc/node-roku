import {
  DebugServerError,
  scheduleChannelPerformanceLogging,
} from '@dlenroc/roku-debug-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('scheduleChannelPerformanceLogging', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('schedule channel stats logging', async () => {
    const interval = 10;
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs(`chanperf -r ${interval}`)
        .resolves(
          [
            'channel: mem=15156KiB{anon=2720,file=12392,shared=44,swap=0},%cpu=7{user=1,sys=6}',
            `repeat ${interval}s (on dev console), chanperf -r 0 to stop`,
          ].join('\n')
        ),
    };

    const result = await scheduleChannelPerformanceLogging(executor, {
      interval,
    });
    assert.deepStrictEqual(result, interval);
  });

  it('supports CRLF line endings', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('chanperf -r 1')
        .resolves(
          [
            'channel: mem=78776KiB{anon=7604,file=19580,shared=51592,swap=0},%cpu=18{user=12,sys=5}',
            'repeat 1s (on dev console), chanperf -r 0 to stop',
          ].join('\r\n')
        ),
    };

    const result = await scheduleChannelPerformanceLogging(executor, {
      interval: 1,
    });
    assert.strictEqual(result, 1);
  });

  it('unschedule channel stats logging', async () => {
    const interval = 0;
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs(`chanperf -r ${interval}`)
        .resolves('channel: mem and cpu data not available'),
    };

    const result = await scheduleChannelPerformanceLogging(executor, {
      interval,
    });
    assert.deepStrictEqual(result, interval);
  });

  it('throws if failed to parse', async () => {
    const interval = 0;
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs(`chanperf -r ${interval}`)
        .resolves(''),
    };

    const result = scheduleChannelPerformanceLogging(executor, { interval });
    await assert.rejects(result, DebugServerError);
  });
});
