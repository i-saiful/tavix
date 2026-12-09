import { VideoPlayer } from "tavix";

const video = {
  src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  poster: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1280&q=80",
};

export default function VideoPlayerComponent() {
  return <VideoPlayer {...video} />;
}
