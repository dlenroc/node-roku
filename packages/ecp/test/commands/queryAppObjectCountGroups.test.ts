import { queryAppObjectCountGroups } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryAppObjectCountGroups', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const objects =
      '<objects-count>1</objects-count><objects><object><type>roInt</type><count>1</count></object></objects>';
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs(
          'query/app-object-counts/dev?format=app-and-group-totals',
          { method: 'GET' }
        )
        .resolves(
          new Response(
            `<app-object-counts><channel-id>dev</channel-id><objects-counts><totals>${objects}</totals><groups><group><name>ODC</name><thread-id>7E1234</thread-id>${objects}</group></groups></objects-counts><status>OK</status></app-object-counts>`
          )
        ),
    };

    const counts = {
      'objects-count': 1,
      objects: { object: [{ type: 'roInt', count: 1 }] },
    };
    assert.deepStrictEqual(
      await queryAppObjectCountGroups(executor, { appId: 'dev' }),
      {
        'channel-id': 'dev',
        'objects-counts': {
          totals: counts,
          groups: {
            group: [{ name: 'ODC', 'thread-id': '7E1234', ...counts }],
          },
        },
        status: 'OK',
      }
    );
  });
});
