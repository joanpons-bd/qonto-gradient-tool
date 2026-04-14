# Qonto Gradient Tool

A Figma plugin for generating dawn-inspired gradients using modular multiplication math, WebGL rendering, and Oklab color blending.

## Installation

1. Unzip the folder
2. Open **Figma Desktop**
3. Go to **Plugins > Development > Import plugin from manifest...**
4. Select the `manifest.json` file from this folder
5. Run the plugin from **Plugins > Development > Qonto Gradient Tool**

## How to use

### Color set
Pick from 5 curated sunrise palettes: Golden Hour, Blushing Sky, Daybreak, Lavender Rise, or Morning Veil.

### Shape controls
- **Multiplier** — Changes the node arrangement pattern (times-table math). Press the play button to auto-animate.
- **Nodes** — Number of color nodes (3-10).

### Gradient feel
- **Softness** — Controls how much each node's color bleeds outward.
- **Mode** — Uniform (all nodes equal) or Progressive (each node gets a different softness).
- **Grain** — Adds film grain texture.

### Node editing
Hover over the gradient preview to see node positions. Click and drag any node to reposition it manually. Manually moved nodes appear as black dots.

### Export
Choose an export size (512, 1024, 2048, or 1920x1080) and click **Apply** to place the gradient in your Figma file. If a frame is selected, the gradient fills it. Otherwise, a new rectangle is created.

### Shuffle
Hit the dice button to randomize everything — color set, multiplier, and node count.

### Record
Press the record button to export a full multiplier sweep (2-100) as a WebM video.

## Standalone preview

You can also open `ui.html` directly in any browser to preview and experiment with gradients. The Apply and Cancel buttons only work inside Figma.
