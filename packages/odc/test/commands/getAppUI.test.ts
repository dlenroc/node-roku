import { getAppUI } from '@dlenroc/roku-odc';
import assert from 'node:assert';
import { it } from 'node:test';

it('getAppUI keeps line breaks in attribute values', async () => {
  const xml = '<xml><Label text="line 1\nline 2"/></xml>\n';
  const executor = { execute: async () => new Response(xml) };

  assert.strictEqual(
    await getAppUI(executor),
    '<xml><Label text="line 1&#10;line 2"/></xml>'
  );
});
