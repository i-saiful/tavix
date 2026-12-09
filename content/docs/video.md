A responsive wrapper around the native `<video>` element with the browser's own controls.

## Import Video

```jsx
import { Video } from "tavix";
```

## Component API

```jsx
<Video
  src="/media/intro.mp4"
  poster="/media/intro.jpg"
  controls
  autoPlay={false}
  muted={false}
  loop={false}
  playsInline
  preload="metadata"
  className="aspect-video"
/>
```

### Props

- `src` (`string`): Video file URL. You can omit it and pass `<source>` elements as `children`.
- `poster` (`string`): Image shown before the video plays.
- `width` (`number | string`): Native `width` attribute.
- `height` (`number | string`): Native `height` attribute.
- `controls` (`boolean`, default `true`): Shows the browser's built-in controls.
- `autoPlay` (`boolean`, default `false`): Starts playing on load. Browsers usually require `muted` for this to work.
- `muted` (`boolean`, default `false`): Starts muted.
- `loop` (`boolean`, default `false`): Restarts when the video ends.
- `playsInline` (`boolean`, default `true`): Plays inside the page on iOS instead of opening full screen.
- `preload` (`"none" | "metadata" | "auto"`, default `"metadata"`): How much to load in advance. `none` loads nothing, `metadata` loads duration and size, `auto` may load the whole file.
- `className` (`string`, default `""`): Extra classes added to the wrapper `<div>`.
- `children` (`ReactNode`): Content inside `<video>`, such as `<source>` and `<track>`.
- `ref` (`Ref<HTMLVideoElement>`): Forwarded to the `<video>` element, so you can call `play()`, `pause()` and so on.
- `...props`: Any other native `<video>` attribute, such as `crossOrigin`, `onEnded`, `onPlay`, `controlsList`.

## Behavior

- The wrapper is full width with a large radius and hidden overflow, and the video fills it.
- For custom controls, use [VideoPlayer](video-player.md).

## Examples

### Multiple sources and captions

```jsx
<Video poster="/media/intro.jpg">
  <source src="/media/intro.webm" type="video/webm" />
  <source src="/media/intro.mp4" type="video/mp4" />
  <track kind="captions" src="/media/intro.vtt" srclang="en" label="English" default />
</Video>
```

### Autoplay loop

```jsx
<Video src="/media/loop.mp4" autoPlay muted loop controls={false} />
```

### Control with a ref

```jsx
const ref = useRef(null);

<Video ref={ref} src="/media/intro.mp4" />
<button onClick={() => ref.current.play()}>Play</button>
```

## Accessibility

- Add a `<track kind="captions">` for spoken content.
- Do not rely on autoplay for important content.
