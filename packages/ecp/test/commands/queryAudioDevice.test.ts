import { ECPError, queryAudioDevice } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import sinon from 'sinon';

describe('queryAudioDevice', () => {
  afterEach(() => sinon.verifyAndRestore());

  it('returns parsed response', async () => {
    const executor = {
      execute: sinon
        .mock()
        .withExactArgs('query/audio-device', { method: 'GET' })
        .resolves(
          new Response(
            `<audio-device><capabilities><all-destinations>hdmi,spdif</all-destinations></capabilities><global><muted>false</muted><volume>100</volume><destination-list>hdmi</destination-list></global><destinations><destination name="hdmi"><muted>false</muted><volume>100</volume></destination></destinations></audio-device>`
          )
        ),
    };

    const result = await queryAudioDevice(executor);

    assert.deepStrictEqual(result, {
      capabilities: { 'all-destinations': 'hdmi,spdif' },
      global: { muted: false, volume: 100, 'destination-list': 'hdmi' },
      destinations: {
        destination: [{ name: 'hdmi', muted: false, volume: 100 }],
      },
    });
  });

  it('throws if request failed', async () => {
    const executor = {
      execute: sinon.mock().resolves(new Response(null, { status: 404 })),
    };

    await assert.rejects(queryAudioDevice(executor), ECPError);
  });
});
