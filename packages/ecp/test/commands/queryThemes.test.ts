import { ECPError, queryThemes } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryThemes', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/themes', { method: 'GET' })
        .resolves(
          new Response(
            `<themes><theme id="brand" selected="true">Roku (Default)</theme><theme id="Space">Nebula</theme></themes>`
          )
        ),
    };

    const result = await queryThemes(executor);

    assert.deepStrictEqual(result, [
      { id: 'brand', selected: true, name: 'Roku (Default)' },
      { id: 'Space', name: 'Nebula' },
    ]);
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(queryThemes(executor), ECPError);
  });
});
