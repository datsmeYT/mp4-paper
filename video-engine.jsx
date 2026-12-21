import config from "./config.json";

const FOLDER_NAME = "mp4-paper";
const VIDEO_PATH = `${FOLDER_NAME}/${config.videoFile || "wallpaper.mp4"}`;
const CROSSFADE = Number(config.crossfadeSeconds ?? 0.25);
const LOOP_OFFSET = Number(config.loopOffsetSeconds ?? 0);
const PLAYBACK_RATE = Number(config.playbackRate ?? 1.0);
const DEFAULT_OPACITY = Number(config.opacity ?? 1.0);
const SHOW_SLIDER = config.showSlider !== false;

export const refreshFrequency = false;

export const className = `
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -10;
  pointer-events: none;
  overflow: hidden;

  .video-layer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: ${DEFAULT_OPACITY};
  }

  video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity ${CROSSFADE}s linear;
  }

  .opacity-control {
    position: fixed;
    bottom: 16px;
    right: 16px;
    z-index: 9999;
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border-radius: 20px;
    background: rgba(20, 20, 20, 0.55);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #fff;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 11px;
    opacity: 0.2;
    transition: opacity 0.2s ease;
  }

  .opacity-control:hover {
    opacity: 1;
  }

  .opacity-control input[type="range"] {
    width: 75px;
    accent-color: #ffffff;
    cursor: pointer;
  }
`;

const setupWidget = (container) => {
  if (!container || container.dataset.initialized) return;
  container.dataset.initialized = "true";

  const videoLayer = container.querySelector(".video-layer");
  const v1 = container.querySelector(".v1");
  const v2 = container.querySelector(".v2");
  const slider = container.querySelector(".opacity-slider");
  const label = container.querySelector(".opacity-value");
  let swapping = false;

  // Restore saved slider value if adjusted previously
  const savedOpacity = localStorage.getItem("mp4-paper-opacity");
  const initialOpacity = savedOpacity !== null ? Number(savedOpacity) : DEFAULT_OPACITY;
  videoLayer.style.opacity = initialOpacity;
  if (slider && label) {
    slider.value = initialOpacity;
    label.textContent = `${Math.round(initialOpacity * 100)}%`;

    slider.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      videoLayer.style.opacity = val;
      label.textContent = `${Math.round(val * 100)}%`;
      localStorage.setItem("mp4-paper-opacity", val);
    });
  }

  v1.playbackRate = PLAYBACK_RATE;
  v2.playbackRate = PLAYBACK_RATE;

  const swap = (active, next) => {
    if (swapping) return;
    swapping = true;

    next.currentTime = 0;
    next.playbackRate = PLAYBACK_RATE;
    next.play().catch(() => {});
    next.style.opacity = "1";
    active.style.opacity = "0";

    setTimeout(() => {
      active.pause();
      active.currentTime = 0;
      swapping = false;
    }, CROSSFADE * 1000 + 50);
  };

  [v1, v2].forEach((vid, idx) => {
    const other = idx === 0 ? v2 : v1;

    vid.addEventListener("timeupdate", () => {
      if (!vid.duration) return;
      const triggerTime = Math.max(0.1, vid.duration - LOOP_OFFSET - CROSSFADE);
      if (vid.currentTime >= triggerTime) {
        swap(vid, other);
      }
    });

    vid.addEventListener("ended", () => swap(vid, other));
  });
};

export const render = () => (
  <div ref={setupWidget} style={{ width: "100%", height: "100%" }}>
    <div className="video-layer">
      <video className="v1" src={VIDEO_PATH} autoPlay muted playsInline preload="auto" style={{ opacity: 1 }} />
      <video className="v2" src={VIDEO_PATH} muted playsInline preload="auto" style={{ opacity: 0 }} />
    </div>

    {SHOW_SLIDER && (
      <div className="opacity-control" title="Wallpaper Opacity">
        <input
          className="opacity-slider"
          type="range"
          min="0"
          max="1"
          step="0.05"
          defaultValue={DEFAULT_OPACITY}
        />
        <span className="opacity-value">{Math.round(DEFAULT_OPACITY * 100)}%</span>
      </div>
    )}
  </div>
);

