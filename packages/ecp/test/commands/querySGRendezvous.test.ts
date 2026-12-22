import { ECPError, querySGRendezvous } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('querySGRendezvous', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/sgrendezvous', { method: 'GET' })
        .resolves(
          new Response(
            `<sgrendezvous><data><tracking-enabled>true</tracking-enabled><count>1</count><item><id>1</id><start-tm>783896</start-tm><end-tm>783897</end-tm><line-number>7</line-number><file>pkg:/components/Ticker.brs</file></item></data><status>OK</status></sgrendezvous>`
          )
        ),
    };

    const result = await querySGRendezvous(executor);

    assert.deepStrictEqual(result, {
      data: {
        'tracking-enabled': true,
        count: 1,
        item: [
          {
            id: 1,
            'start-tm': 783896,
            'end-tm': 783897,
            'line-number': 7,
            file: 'pkg:/components/Ticker.brs',
          },
        ],
      },
      status: 'OK',
    });
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(querySGRendezvous(executor), ECPError);
  });
});
