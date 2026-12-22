import { queryApps, queryDeviceInfo, queryRegistry } from '@dlenroc/roku-ecp';
import assert from 'node:assert';
import { describe, it } from 'node:test';

const respond = (xml: string) => ({ execute: async () => new Response(xml) });

describe('xml parsing', () => {
  it('keeps app names and versions as strings', async () => {
    const executor = respond(
      '<apps><app id="1" type="appl" version="1.10">2048</app><app id="2" type="appl" version="2.0">Tom &amp; Jerry</app></apps>'
    );
    assert.deepStrictEqual(await queryApps(executor), [
      { id: 1, type: 'appl', version: '1.10', name: '2048' },
      { id: 2, type: 'appl', version: '2.0', name: 'Tom & Jerry' },
    ]);
  });

  it('keeps registry keys and values as strings', async () => {
    const executor = respond(
      '<plugin-registry><registry><space-available>10</space-available><sections><section><name>1e3</name><items><item><key>01</key><value>007</value></item><item><key>b</key><value>true</value></item></items></section></sections></registry></plugin-registry>'
    );
    const result = await queryRegistry(executor, { appId: 'dev' });
    assert.deepStrictEqual(result, {
      registry: {
        'space-available': 10,
        sections: {
          section: {
            name: '1e3',
            items: {
              item: [
                { key: '01', value: '007' },
                { key: 'b', value: 'true' },
              ],
            },
          },
        },
      },
    });
  });

  it('keeps device identifiers as strings', async () => {
    const executor = respond(
      '<device-info><serial-number>12E45678</serial-number><network-name>0123</network-name><uptime>42</uptime><is-tv>false</is-tv></device-info>'
    );
    assert.deepStrictEqual(await queryDeviceInfo(executor), {
      'serial-number': '12E45678',
      'network-name': '0123',
      uptime: 42,
      'is-tv': false,
    });
  });
});
