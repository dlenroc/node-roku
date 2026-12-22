import { deleteComponentLibrary } from '@dlenroc/roku-developer-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';
import { fromFormData } from '../../src/internal/fromFormData.js';

describe('deleteComponentLibrary', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('sends command', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('plugin_install', {
          method: 'POST',
          body: sinon.match((body) =>
            sinon
              .match({
                mysubmit: 'Delete',
                app_type: 'dcl',
                fileName: 'lib.zip',
              })
              .test(fromFormData(body))
          ),
        })
        .resolves(new Response()),
    };

    assert.strictEqual(
      await deleteComponentLibrary(executor, { fileName: 'lib.zip' }),
      undefined
    );
  });
});
