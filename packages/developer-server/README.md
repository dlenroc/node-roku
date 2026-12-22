# @dlenroc/roku-developer-server · [![NPM Version](https://img.shields.io/npm/v/@dlenroc/roku-developer-server)](https://www.npmjs.com/package/@dlenroc/roku-developer-server)

Client for [host utilities](https://developer.roku.com/en-gb/docs/developer-program/getting-started/developer-setup.md) provided via a web page at `http://<ip>`

## Installation

```sh
npm install @dlenroc/roku-developer-server
```

## Usage

```typescript
import { DeveloperServerExecutor, installChannel } from '@dlenroc/roku-developer-server';
import fs from 'node:fs';

const ctx = new DeveloperServerExecutor({
  address: 'http://<ip>',
  username: '<username>',
  password: '<password>',
});

const app = fs.readFileSync('<path_to_channel>');
await installChannel(ctx, { content: app });
```

📝 Retrieving content from methods returning file paths requires an extra request.

```typescript
const path = await takeScreenshot(ctx);
const response = await ctx.execute(path);
const content = await response.arrayBuffer();
```

---

| Method              | Description                                                                    |
| ------------------- | ------------------------------------------------------------------------------ |
| `checkForUpdate`    | Check for a software update, the device may install it and reboot              |
| `convertToSquashfs` | Compress sideloaded channel using Squashfs                                     |
| `convertToZip`      | Compress sideloaded channel using Zip                                          |
| `deleteAll`         | Delete sideloaded channel and all component libraries                          |
| `deleteChannel`     | Delete sideloaded channel                                                      |
| `deleteComponentLibrary`| Delete sideloaded component library                                            |
| `deletePackage`     | Delete sideloaded channel package                                              |
| `getPackages`       | Returns sideloaded channel and component libraries                             |
| `inspectPackage`    | Inspect channel package                                                        |
| `installChannel`    | Sideload a channel from a zip file                                             |
| `installComponentLibrary`| Sideload a component library from a zip file                                   |
| `packageChannel`    | Package sideloaded channel and return path to it                               |
| `reboot`            | Reboot the device                                                              |
| `rekey`             | Rekey device from existing package signed with desired key                     |
| `saveProfilingData` | Saves the profiling data and returns the path to it                            |
| `takeScreenshot`    | Takes a screenshot of the sideloaded channel and returns the path to the image |

## RSG 2.0 (TypeScript) channels

Channels built with the [RSG 2.0 SDK](https://gitlab.com/rokudev/rsg-sdk) are installed the same way. While such a channel is running, its JavaScript engine can be debugged with any Chrome DevTools Protocol client, targets are listed at `http://<ip>:9999/json/list`.
