import { DebugServerError, getTargets } from '@dlenroc/roku-debug-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('getTargets', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('return targets', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('target list')
        .resolves('* [0] main\r\n  [1] Native UI\r\n  [2] (dev) | 8939'),
    };

    assert.deepStrictEqual(await getTargets(executor), [
      { id: 0, name: 'main', selected: true },
      { id: 1, name: 'Native UI', selected: false },
      { id: 2, name: '(dev) | 8939', selected: false },
    ]);
  });

  it('throws if failed to parse', async () => {
    const executor = { execute: sinon.mock().resolves('') };
    await assert.rejects(getTargets(executor), DebugServerError);
  });
});
