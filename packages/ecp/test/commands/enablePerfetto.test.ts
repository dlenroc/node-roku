import { ECPError, enablePerfetto } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('enablePerfetto', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('perfetto/enable/dev', { method: 'POST' })
        .resolves(
          new Response(
            `<perfetto-enable><enabled-channels><channel>dev</channel></enabled-channels><application-already-started>false</application-already-started><timestamp>1</timestamp><timestamp-end>2</timestamp-end><status>OK</status></perfetto-enable>`
          )
        ),
    };

    const result = await enablePerfetto(executor, { appId: 'dev' });

    assert.deepStrictEqual(result, {
      'enabled-channels': { channel: ['dev'] },
      'application-already-started': false,
      timestamp: 1,
      'timestamp-end': 2,
      status: 'OK',
    });
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(enablePerfetto(executor, { appId: 'dev' }), ECPError);
  });
});
