import { inject } from '@dlenroc/roku-odc';
import JSZip from 'jszip';
import assert from 'node:assert';
import { describe, it } from 'node:test';

async function getServerComponent(options?: { port?: number }) {
  const zip = new JSZip();
  zip.file('manifest', 'title=App');
  zip.file('source/main.brs', 'sub main()\nend sub');

  const app = await zip.generateAsync({ type: 'arraybuffer' });
  const result = await JSZip.loadAsync(await inject(app, options));
  return result.file('components/odc/server.xml')!.async('string');
}

describe('inject', () => {
  it('uses default port', async () => {
    assert.match(await getServerComponent(), /id="port".+value="8062"/);
  });

  it('uses custom port', async () => {
    assert.match(
      await getServerComponent({ port: 9000 }),
      /id="port".+value="9000"/
    );
  });
});
