# @dlenroc/roku-odc · [![NPM Version](https://img.shields.io/npm/v/@dlenroc/roku-odc)](https://www.npmjs.com/package/@dlenroc/roku-odc)

Client for runtime utilities

## Installation

```sh
npm install @dlenroc/roku-odc
```

## Usage

> ⚠️ `inject(app)` must be used to inject backend into your application

```typescript
import { ODCExecutor, getRegistry } from '@dlenroc/roku-odc';

const ctx = new ODCExecutor({ address: 'http://<ip>:8062' });
const registry = await getRegistry(ctx);
console.log(registry);
```

---

## Port

The backend listens on port `8062` by default. Older versions used `8061`, which is taken by the system on Roku OS 16. The port can be changed if necessary.

```typescript
const app = await inject(content, { port: 9000 });
const ctx = new ODCExecutor({ address: 'http://<ip>:9000' });
```

## Launch parameters

All of the above commands require the application to be up and running, but some of them can also be run using [ECP](/packages/ecp#readme) during startup

```typescript
await ecp.launch('dev', { odc_clear_registry: true });
```

```typescript
await ecp.launch('dev', { odc_registry: /* state */ })
```

```typescript
await ecp.launch('dev', { odc_channel_data: /* data */ })
```

```typescript
await ecp.launch('dev', {
  odc_entry_point: 'channel' | 'screensaver' | 'screensaver-settings',
});
```
