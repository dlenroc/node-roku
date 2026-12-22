import { deleteAll } from '@dlenroc/roku-developer-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';
import { fromFormData } from '../../src/internal/fromFormData.js';

describe('deleteAll', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('sends command', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('plugin_install', {
          method: 'POST',
          body: sinon.match((body) =>
            sinon.match({ mysubmit: 'DeleteAll' }).test(fromFormData(body))
          ),
        })
        .resolves(new Response()),
    };

    assert.strictEqual(await deleteAll(executor), undefined);
  });
});
