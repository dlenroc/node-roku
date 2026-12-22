import { ECPError, queryScreensavers } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryScreensavers', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/screensavers', { method: 'GET' })
        .resolves(
          new Response(
            `<screensavers><screensaver id="278897" selected="true" default="true">Logo Rain</screensaver></screensavers>`
          )
        ),
    };

    const result = await queryScreensavers(executor);

    assert.deepStrictEqual(result, [
      { id: 278897, selected: true, default: true, name: 'Logo Rain' },
    ]);
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(queryScreensavers(executor), ECPError);
  });
});
