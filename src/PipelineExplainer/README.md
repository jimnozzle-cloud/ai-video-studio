# PipelineExplainer — Remotion component

A vertical 2D cartoon explainer component for Remotion. It is designed for a 9:16 composition and uses SVG drawings, animated characters, pipeline illustrations, and captions.

## 1. Add the files

Copy the `PipelineExplainer` folder into your project's `src/` directory so the path is:

`src/PipelineExplainer/PipelineExplainer.tsx`

## 2. Register it in `src/Root.tsx`

Add this import with your other imports:

```tsx
import { PipelineExplainer } from "./PipelineExplainer/PipelineExplainer";
```

Inside the fragment returned by `RemotionRoot`, add:

```tsx
<Composition
  id="PipelineExplainer"
  component={PipelineExplainer}
  durationInFrames={1800}
  fps={30}
  width={1080}
  height={1920}
/>
```

Do not delete your existing `HelloWorld`, `Logo`, `Title`, or `LazyRobot` compositions.

## 3. Run it

In GitHub Codespaces terminal:

```bash
git pull
npm run dev
```

Select **PipelineExplainer** in Remotion Studio's left sidebar.

## 4. Render an MP4

In a second Codespaces terminal (or after stopping the Studio server), run:

```bash
npx remotion render PipelineExplainer out/pipeline-explainer.mp4
```

## Video settings

- Aspect ratio: 9:16
- Resolution: 1080 × 1920
- Frame rate: 30 fps
- Duration: 1800 frames = 60 seconds

## Scene timing

- Intro: 0–12 seconds
- Straight pipeline: 12–26 seconds
- Zigzag pipeline: 26–40 seconds
- Flexible bends: 40–52 seconds
- Burst illustration: 52–60 seconds

This is a visual first draft. It does not include voice-over, music, or subtitles as separate timed tracks yet.
