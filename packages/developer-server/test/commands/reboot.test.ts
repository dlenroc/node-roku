import { reboot } from '@dlenroc/roku-developer-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';
import { fromFormData } from '../../src/internal/fromFormData.js';

describe('reboot', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('sends command', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('plugin_swup', {
          method: 'POST',
          body: sinon.match((body) =>
            sinon
              .match({
                mysubmit: 'Reboot',
              })
              .test(fromFormData(body))
          ),
        })
        .resolves(new Response()),
    };

    const result = await reboot(executor);
    assert.strictEqual(result, undefined);
  });
});
