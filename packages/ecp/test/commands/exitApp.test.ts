import { exitApp } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('exitApp', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('exits app', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('exit-app/dev', { method: 'POST' })
        .resolves(new Response('', { status: 200 })),
    };

    assert.strictEqual(await exitApp(executor, { appId: 'dev' }), true);
  });

  it('terminates app', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('exit-app/dev/true', { method: 'POST' })
        .resolves(new Response('', { status: 200 })),
    };

    assert.strictEqual(
      await exitApp(executor, { appId: 'dev', terminate: true }),
      true
    );
  });

  it('returns false if app is not running', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('exit-app/dev', { method: 'POST' })
        .resolves(new Response('', { status: 202 })),
    };

    assert.strictEqual(await exitApp(executor, { appId: 'dev' }), false);
  });
});
