import { queryChannelLimits } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryChannelLimits', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/chanlimits/dev', { method: 'GET' })
        .resolves(
          new Response(
            '<chanlimits><channel-id>dev</channel-id><foreground-memory-limit>272629760</foreground-memory-limit><background-memory-limit>213909504</background-memory-limit><status>OK</status></chanlimits>'
          )
        ),
    };

    assert.deepStrictEqual(
      await queryChannelLimits(executor, { appId: 'dev' }),
      {
        'channel-id': 'dev',
        'foreground-memory-limit': 272629760,
        'background-memory-limit': 213909504,
        status: 'OK',
      }
    );
  });
});
