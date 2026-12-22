import { getPackages } from '@dlenroc/roku-developer-server';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('getPackages', () => {
  afterEach(() => sinon.verifyAndRestore());

  const createExecutor = (packages: string) => ({
    execute: sinon
      .mock()
      .withExactArgs('plugin_install?dcl_enabled=1', { method: 'GET' })
      .resolves(
        new Response(
          `var params = JSON.parse('{"messages":null,"metadata":{"dev_id":"8b19","dev_key":true,"voice_sdk":false},"packages":${packages}}');`
        )
      ),
  });

  it('returns packages', async () => {
    const packages = [
      {
        appType: 'dcl',
        archiveFileName: 'lib.zip',
        fileType: 'zip',
        id: '0',
        location: 'nvram',
        md5: 'f65a261d3dd79faead9705f816f75165',
        pkgPath: '',
        size: '41813',
      },
    ];

    const executor = createExecutor(JSON.stringify(packages));
    assert.deepStrictEqual(await getPackages(executor), packages);
  });

  it('returns empty array if nothing is installed', async () => {
    assert.deepStrictEqual(await getPackages(createExecutor('[]')), []);
  });
});
