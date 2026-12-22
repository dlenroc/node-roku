import { installComponentLibrary } from '@dlenroc/roku-developer-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';
import { fromFormData } from '../../src/internal/fromFormData.js';

describe('installComponentLibrary', () => {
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
                mysubmit: 'Install',
                app_type: 'dcl',
                archive: sinon.match({ name: 'lib.zip', size: 2 }),
              })
              .test(fromFormData(body))
          ),
        })
        .resolves(new Response()),
    };

    assert.strictEqual(
      await installComponentLibrary(executor, {
        content: Buffer.from('PK'),
        fileName: 'lib.zip',
      }),
      undefined
    );
  });
});
