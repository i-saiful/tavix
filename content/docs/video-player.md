A video with custom controls: play/pause, progress, volume, skip, playback speed and fullscreen.

## Import VideoPlayer

```jsx
import { VideoPlayer } from "tavix";
```

## Component API

```jsx
<VideoPlayer
  src="/media/intro.mp4"
  poster="/media/intro.jpg"
  autoPlay={false}
  muted={false}
  loop={false}
  playsInline
  preload="metadata"
  className="aspect-video"
/>
```

### Props

- `src` (`string`): Video file URL.
- `poster` (`string`): Image shown before the video plays.
- `width` (`number | string`): Native `width` attribute.
- `height` (`number | string`): Native `height` attribute.
- `autoPlay` (`boolean`, default `false`): Starts playing on load. Browsers usually require `muted` for this to work.
- `muted` (`boolean`, default `false`): Initial muted state. The user can change it with the volume controls.
- `loop` (`boolean`, default `false`): Restarts when the video ends.
- `playsInline` (`boolean`, default `true`): Plays inside the page on iOS instead of opening full screen.
- `preload` (`"none" | "metadata" | "auto"`, default `"metadata"`): How much to load in advance.
- `className` (`string`, default `""`): Extra classes added to the player wrapper.
- `...props`: Any other attribute passed to the inner `<video>`, such as `crossOrigin`, `onEnded`, `onPlay`. `children` is not forwarded, so `<source>` and `<track>` cannot be added; use `src`.

## Controls

- **Play / pause:** the center button, the bottom button, or a click anywhere on the video.
- **Progress:** a slider with the current time and total duration.
- **Volume:** mute button and a slider from 0 to 1 in steps of 0.05. Setting volume to 0 mutes.
- **Skip:** rewind or forward by 2 seconds.
- **Speed:** a menu with a slider from `0.25` to `2` in steps of `0.25`, and presets `0.5`, `1`, `1.25`, `1.5`, `2`.
- **Fullscreen:** toggles fullscreen for the whole player.

## Behavior

- The native controls are turned off (`controls={false}`) and not configurable. Use [Video](video.md) for the browser's controls.
- State is kept inside the player. You cannot read or set the time, volume or speed from props, and there is no `ref` or callback prop for them.
- The initial speed is `1x` and the initial volume is full.

## Examples

### Autoplay muted loop

```jsx
<VideoPlayer src="/media/loop.mp4" autoPlay muted loop />
```

### Fixed size

```jsx
<VideoPlayer src="/media/intro.mp4" className="aspect-video" />
```

## Accessibility

- Every control is a button or slider with an `aria-label`. Mute and fullscreen use `aria-pressed`.
- The speed menu has `role="menu"` and the presets use `role="menuitemradio"`.
- There is no caption track support. Use [Video](video.md) if you need `<track>`.
