# @dlenroc/roku-ecp · [![NPM Version](https://img.shields.io/npm/v/@dlenroc/roku-ecp)](https://www.npmjs.com/package/@dlenroc/roku-ecp)

Client for [external control protocol](https://developer.roku.com/en-gb/docs/developer-program/debugging/external-control-api.md#external-control-service-commands) provided on port `8060`

## Installation

```sh
npm install @dlenroc/roku-ecp
```

## Usage

```typescript
import { ECPExecutor, launch } from '@dlenroc/roku-ecp';

const ctx = new ECPExecutor({ address: 'http://<ip>:8060' });
await launch(ctx, { appId: 'dev' });
```

## API

```ts
enablePerfetto(payload: { appId: AppId }): Promise<Failure | PerfettoStatus>
```

```ts
exitApp(payload: { appId: AppId; terminate?: boolean }): Promise<boolean>
```

```ts
input(payload: Record<string, unknown>): Promise<void>
```

```ts
keydown(payload: { key: string }): Promise<void>
```

```ts
keypress(payload: { key: string }): Promise<void>
```

```ts
keyup(payload: { key: string }): Promise<void>
```

```ts
launch(payload: { appId: AppId; params?: Record<string, unknown> }): Promise<void>
```

```ts
queryActiveApp(): Promise<ActiveApp>
```

```ts
queryAppObjectCountGroups(payload: { appId: AppId }): Promise<Failure | AppObjectCountGroups>
```

```ts
queryAppObjectCounts(payload: { appId: AppId }): Promise<Failure | AppObjectCounts>
```

```ts
queryApps(config?: Config<Context>): Promise<App[]>
```

```ts
queryAppSources(payload?: { excludeBinaries?: boolean }): Promise<ArrayBuffer>
```

```ts
queryAppState(payload: { appId: AppId }): Promise<Failure | AppState>
```

```ts
queryAppUI(): Promise<string>
```

```ts
queryAudioDevice(): Promise<AudioDevice>
```

```ts
queryChannelLimits(payload: { appId: AppId }): Promise<Failure | ChannelLimits>
```

```ts
queryChannelPerformance(payload?: { appId?: AppId; params?: Record<string, unknown> }): Promise<Failure | ChannelPerformance>
```

```ts
queryDeviceInfo(): Promise<DeviceInfo>
```

```ts
queryFWBeacons(): Promise<Failure | FWBeacons>
```

```ts
queryGraphicsFrameRate(): Promise<Failure | GraphicsFrameRate>
```

```ts
queryIcon(payload: { appId: AppId }): Promise<ArrayBuffer>
```

```ts
queryMediaPlayer(): Promise<MediaInfo>
```

```ts
queryR2D2Bitmaps(payload?: { appId?: AppId }): Promise<Failure | R2D2Bitmaps>
```

```ts
queryRegistry(payload: { appId: AppId }): Promise<Failure | Registry>
```

```ts
querySGNodesAll(payload?: { appId?: AppId }): Promise<string>
```

```ts
querySGNodesCounts(payload?: { appId?: AppId }): Promise<Failure | SGNodesCounts>
```

```ts
querySGNodesNodes(payload: { appId?: AppId; nodeId: string }): Promise<string>
```

```ts
querySGNodesRoots(payload?: { appId?: AppId }): Promise<string>
```

```ts
querySGRendezvous(): Promise<SGRendezvous>
```

```ts
queryScreensavers(): Promise<Screensaver[]>
```

```ts
queryThemes(): Promise<Theme[]>
```

```ts
// removed in Roku OS 12.0
search(payload: Record<string, unknown>): Promise<void>
```

```ts
trackFWBeacons(payload?: { appId?: AppId }): Promise<Failure | FWBeaconsStatus>
```

```ts
trackSGRendezvous(payload?: { appId?: AppId }): Promise<Failure | SGRendezvousStatus>
```

```ts
triggerPerfettoHeapGraph(payload: { appId: AppId }): Promise<Failure | PerfettoHeapGraphStatus>
```

```ts
untrackFWBeacons(payload?: { appId?: AppId }): Promise<Failure | FWBeaconsStatus>
```

```ts
untrackSGRendezvous(payload?: { appId?: AppId }): Promise<Failure | SGRendezvousStatus>
```

## Perfetto

Once `enablePerfetto` is called, the trace of the app is streamed over the `ws://<ip>:8060/perfetto-session` WebSocket. Save the received binary messages to a file and open it in [Perfetto UI](https://ui.perfetto.dev).
