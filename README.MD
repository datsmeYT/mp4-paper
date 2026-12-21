# mp4-paper

A lightweight, seamless looping `.mp4` live wallpaper widget for [Übersicht](https://tracesof.net).

![mp4-paper screenshot](screenshot.png)

## Features

* **Seamless Double-Buffered Looping:** Uses two alternating video layers with configurable crossfading to eliminate the freeze/stutter found in standard HTML `<video loop>` playback.
* **Works on Older macOS Versions:** Runs natively inside Übersicht's WebView (tested on macOS 12 Monterey and newer).
* **On-Screen Opacity Slider:** Includes a discreet hover pill in the bottom-right corner so you can dim or hide the wallpaper anytime you need to see desktop icons or Finder's drag-selection box underneath.
* **Easy JSON Configuration:** Change video files, playback speed, loop trim points, and opacity without touching any JavaScript.

---

## Installation

1. Download this repository as a `.zip` file (or clone it) and unzip it.
2. Make sure the folder is named **`mp4-paper`**.
3. Open your Übersicht widgets folder (**Übersicht menu bar icon > Open Widgets Folder**).
4. Move `mp4-paper` into your widgets folder.
5. Place your `.mp4` video inside `mp4-paper` and name it **`wall.mp4`** (or update `videoFile` in `config.json`).
6. Click **Refresh All Widgets** in the Übersicht menu bar.

---

## Configuration (`config.json`)

Edit `config.json` inside the widget folder to customize behavior:

```json
{
  "videoFile": "wallpaper.mp4",
  "crossfadeSeconds": 0.25,
  "loopOffsetSeconds": 0.0,
  "playbackRate": 1.0,
  "opacity": 1.0,
  "showSlider": true
}
```

| Option | Default | Description |
| :--- | :--- | :--- |
| `videoFile` | `"wall.mp4"` | Filename of the `.mp4` video inside the widget folder. |
| `crossfadeSeconds` | `0.25` | Duration (in seconds) of the crossfade between loops. Use `0.05` for seamless loops or `0.25–0.5` for a smooth dissolve. |
| `loopOffsetSeconds` | `0.0` | Triggers the loop early (in seconds) before the video ends—useful for trimming black frames or pauses at the end of a clip. |
| `playbackRate` | `1.0` | Video playback speed (`0.5` = half speed, `1.0` = normal, `1.5` = 1.5x speed). |
| `opacity` | `0.45` | Default video opacity (`0.0` to `1.0`). |
| `showSlider` | `true` | Shows or hides the hover opacity slider in the bottom-right corner. |

---

## Notes & Tips

* **Desktop Icons:** Because Übersicht renders on the desktop icon window layer (`kCGDesktopIconWindowLevel`), full-opacity wallpapers will cover Finder desktop icons. Use the **opacity setting** to dim the video and have a still image as your REAL mac wallpaper to not break the effect (note: for best results use a wallpaper without any effects or a plain color wallpaper), or hide desktop icons via Terminal (`defaults write com.apple.finder CreateDesktop false && killall Finder`).
* **Video Format:** Standard **H.264 `.mp4`** files offer the best compatibility and lowest CPU/GPU usage in macOS WebKit.
