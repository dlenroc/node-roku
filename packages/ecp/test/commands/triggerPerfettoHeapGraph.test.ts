import { ECPError, triggerPerfettoHeapGraph } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('triggerPerfettoHeapGraph', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('perfetto/heapgraph/trigger/dev', { method: 'POST' })
        .resolves(
          new Response(
            `<perfetto-heapgraph-trigger><timestamp>1</timestamp><timestamp-end>2</timestamp-end><status>OK</status></perfetto-heapgraph-trigger>`
          )
        ),
    };

    const result = await triggerPerfettoHeapGraph(executor, { appId: 'dev' });

    assert.deepStrictEqual(result, {
      timestamp: 1,
      'timestamp-end': 2,
      status: 'OK',
    });
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(
      triggerPerfettoHeapGraph(executor, { appId: 'dev' }),
      ECPError
    );
  });
});
