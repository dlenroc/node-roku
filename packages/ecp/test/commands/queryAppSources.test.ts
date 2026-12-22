import { queryAppSources } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryAppSources', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns archive', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/app-sources/dev', { method: 'GET' })
        .resolves(new Response('PK')),
    };

    const result = await queryAppSources(executor);
    assert.strictEqual(Buffer.from(result).toString(), 'PK');
  });

  it('excludes binaries', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs(
          'query/app-sources/dev?source-filter=exclude-binaries-by-name',
          { method: 'GET' }
        )
        .resolves(new Response('PK')),
    };

    const result = await queryAppSources(executor, { excludeBinaries: true });
    assert.strictEqual(Buffer.from(result).toString(), 'PK');
  });
});
