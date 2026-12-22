import { ECPError, querySGNodesCounts } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('querySGNodesCounts', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/sgnodes/counts/dev', { method: 'GET' })
        .resolves(
          new Response(
            `<sgnodes><channel-id>dev</channel-id><sg-nodes><nodes-count>1</nodes-count><nodes-num-bytes-static>280</nodes-num-bytes-static><nodes><node><type>Clock</type><count>1</count><num-bytes-static>280</num-bytes-static></node></nodes></sg-nodes><status>OK</status></sgnodes>`
          )
        ),
    };

    const result = await querySGNodesCounts(executor, { appId: 'dev' });

    assert.deepStrictEqual(result, {
      'channel-id': 'dev',
      'sg-nodes': {
        'nodes-count': 1,
        'nodes-num-bytes-static': 280,
        nodes: {
          node: [{ type: 'Clock', count: 1, 'num-bytes-static': 280 }],
        },
      },
      status: 'OK',
    });
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(
      querySGNodesCounts(executor, { appId: 'dev' }),
      ECPError
    );
  });
});
