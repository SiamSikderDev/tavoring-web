export interface RingFeature {
  id: string;
  index: string;
  name: string;
  shortcut: string;
  category: "Image" | "Video" | "Audio" | "PDF" | "Quick" | "Download";
  tagline: string;
  description: string;
  metric: string;
  tier: "Free" | "Pro";
  tools: string[];
}

export const RING_INDEX = [
  {
    num: "01",
    name: "Image Ring",
    latin: "Convert · Compress · ISNet AI",
    desc: "Switch WebP, AVIF, PNG, or JPG, crop ratios, resize with Lanczos, or strip backgrounds locally in 5.2 seconds.",
  },
  {
    num: "02",
    name: "Video Ring",
    latin: "Trim · Crop · H.264 · GIF",
    desc: "Cut clips with live waveform previews, reframe to 9:16 reels, adjust speed, or shrink 4K captures cleanly.",
  },
  {
    num: "03",
    name: "Audio Ring",
    latin: "MP3 · WAV · FLAC · Normalize",
    desc: "Hear what you trim before exporting, normalize podcasts to -14 LUFS, split silence, or merge voice memos.",
  },
  {
    num: "04",
    name: "PDF & Files",
    latin: "Merge · Split · Sign · Pin",
    desc: "Combine decks, sign documents, extract high-DPI PNGs, move files with Undo, or pin any document above your editor.",
  },
];

export const SPEC_CARDS = [
  {
    value: "100% Local",
    label: "Runs directly on your CPU/GPU. Zero cloud uploads, zero accounts.",
  },
  {
    value: "5.2s AI",
    label: "ISNet-General-Use ONNX cutouts with real-time bottom-right progress.",
  },
  {
    value: "4K Direct",
    label: "Alt + Right-Click videos from X, YouTube, Instagram, and TikTok.",
  },
  {
    value: "0 Credits",
    label: "No per-image fees or rate limits. Free core forever, one-time Pro.",
  },
];

export const FLOW_STEPS = [
  {
    step: "01",
    title: "Summon",
    shortcut: "Ctrl + Alt",
    body: "Hold Ctrl + Alt over any file — or Alt + Right-Click any web video in Chrome, Edge, Brave, or Firefox. TavoRing detects the exact type and spawns the matching 8-petal ring under your cursor.",
    caption: "Context-aware detection · 7 rings · zero window hunting",
  },
  {
    step: "02",
    title: "Hover",
    shortcut: "8 Petals",
    body: "Glide toward the petal you need. Orbiting sub-pills fan out with exact formats, resolutions, and presets — accompanied by crisp, optional @soundcn tactile audio feedback.",
    caption: "WebP · 4K MP4 · ISNet AI · Merge PDF · Colour Pick",
  },
  {
    step: "03",
    title: "Release",
    shortcut: "5.2s Local",
    body: "Release or click once. FFmpeg, yt-dlp, PDF engines, and offline ONNX execute locally while a flat bottom-right progress pill tracks completion directly into your Downloads or source folder.",
    caption: "Real-time toast progress · instant 1-click Undo",
  },
];

export const TOOL_CATALOG: RingFeature[] = [
  {
    id: "img-rmbg",
    index: "01",
    name: "Offline AI Cutout",
    shortcut: "Ctrl + Alt",
    category: "Image",
    tagline: "ISNet-General-Use ONNX background removal",
    description:
      "Studio-grade hair and edge cutouts running 100% locally via onnxruntime. Pre-warmed at startup for crisp 5.2-second turnaround with real-time bottom-right progress.",
    metric: "5.2s avg",
    tier: "Pro",
    tools: ["Local ONNX", "Alpha PNG", "Zero Upload"],
  },
  {
    id: "img-conv",
    index: "02",
    name: "Instant Format Convert",
    shortcut: "Ctrl + Alt",
    category: "Image",
    tagline: "HEIC, WebP, AVIF, PNG, JPG & PDF",
    description:
      "Convert single shots or entire batches straight into web-ready WebP/AVIF or print-ready PNG/JPG without leaving Explorer or Finder.",
    metric: "6 formats",
    tier: "Free",
    tools: ["WebP", "AVIF", "PNG / JPG"],
  },
  {
    id: "img-backdrop",
    index: "03",
    name: "Backdrop Studio",
    shortcut: "Ctrl + Alt",
    category: "Image",
    tagline: "Flat matte & gradient framing for shots",
    description:
      "Turn raw screenshots and cutouts into polished social visuals with live Space, Corners, and aspect-ratio controls.",
    metric: "10 presets",
    tier: "Pro",
    tools: ["1:1 / 16:9", "Padding", "Copy PNG"],
  },
  {
    id: "vid-trim",
    index: "04",
    name: "Waveform Trim Studio",
    shortcut: "Ctrl + Alt",
    category: "Video",
    tagline: "Cut clips while hearing the exact audio",
    description:
      "Scrub real-time audio waveforms, crop aspect ratios (16:9, 9:16, 1:1), and export frame-accurate FFmpeg cuts without opening a heavy editor.",
    metric: "Live audio",
    tier: "Pro",
    tools: ["FFmpeg", "9:16 Crop", "Speed 2×"],
  },
  {
    id: "vid-gif",
    index: "05",
    name: "Video Compress & GIF",
    shortcut: "Ctrl + Alt",
    category: "Video",
    tagline: "Shrink screen recordings by up to 80%",
    description:
      "Create crisp palette-optimized GIFs or H.264 MP4s small enough for Discord, Slack, GitHub PRs, and landing pages.",
    metric: "-80% size",
    tier: "Free",
    tools: ["H.264", "24fps GIF", "Mute Track"],
  },
  {
    id: "aud-cut",
    index: "06",
    name: "Audio Trim & Normalize",
    shortcut: "Ctrl + Alt",
    category: "Audio",
    tagline: "MP3, WAV, FLAC, M4A & -14 LUFS",
    description:
      "Clean up voice memos, extract MP3 tracks from video, split at silence markers, or normalize podcasts to broadcast loudness.",
    metric: "-14 LUFS",
    tier: "Free",
    tools: ["Trim", "Join", "MP3 / FLAC"],
  },
  {
    id: "pdf-suite",
    index: "07",
    name: "PDF Merge, Split & Sign",
    shortcut: "Ctrl + Alt",
    category: "PDF",
    tagline: "Fast local document workbench",
    description:
      "Merge multi-file decks, extract specific pages, stamp handwritten signatures, compress heavy PDFs, or render 300 DPI PNGs.",
    metric: "AES-256",
    tier: "Free",
    tools: ["Merge", "Split", "Draw Sign"],
  },
  {
    id: "quick-pick",
    index: "08",
    name: "Native Colour Picker",
    shortcut: "Win + Alt",
    category: "Quick",
    tagline: "Sample any pixel without freezing screen",
    description:
      "Multi-monitor eyedropper that copies HEX straight to your clipboard — paired with searchable clipboard history, screenshots, and window pinning.",
    metric: "0ms freeze",
    tier: "Free",
    tools: ["HEX / RGB", "Clipboard", "Pin Float"],
  },
  {
    id: "dl-web",
    index: "09",
    name: "Alt + Right-Click Downloader",
    shortcut: "Alt + R-Click",
    category: "Download",
    tagline: "4K video & MP3 straight into Downloads",
    description:
      "Zero browser extensions. Works on YouTube, X (Twitter) feeds, Instagram, TikTok, Facebook, and Pinterest with live progress bar and Cancel.",
    metric: "Up to 4K",
    tier: "Pro",
    tools: ["X / Twitter", "YouTube", "MP3 / WebM"],
  },
];

export const REVIEWS = [
  {
    quote:
      "Replacing three separate web converters, a PDF merger, and a video downloader with one Ctrl + Alt ring saved me hours on launch week.",
    author: "Nadia R.",
    role: "Product designer · Image & PDF Rings",
  },
  {
    quote:
      "Offline ISNet cutouts are shockingly crisp. No uploading client mockups to random SaaS sites, and no credit meter ticking down.",
    author: "Marcus T.",
    role: "Creative engineer · Offline AI Cutout",
  },
  {
    quote:
      "Alt + Right-Click directly on an X video in my feed and dropping a clean 1080p MP4 into Downloads feels like magic.",
    author: "Farhan K.",
    role: "Indie maker · Web Video Downloader",
  },
];

export const QUIZ_Q1 = [
  { id: "images", label: "Images & screenshots" },
  { id: "videos", label: "Clips & web videos" },
  { id: "docs", label: "PDFs & daily files" },
  { id: "system", label: "Colours, clipboard & focus" },
];

export const QUIZ_Q2 = [
  { id: "speed", label: "One-click speed" },
  { id: "privacy", label: "100% offline privacy" },
  { id: "polish", label: "Export-ready polish" },
  { id: "custom", label: "Custom themes & audio" },
];

export function matchRoutine(q1: string, q2: string) {
  if (q1 === "videos") {
    return {
      title: "The Creator Media Ring",
      hotkey: "Alt + R-Click / Ctrl + Alt",
      summary:
        "Combine the 4K Web Downloader with the live Waveform Trim Studio and H.264 compressor. Capture, cut, and post without opening a heavy timeline.",
      steps: ["1. Alt + R-Click video", "2. Trim with live audio", "3. Export 1080p / GIF"],
    };
  }
  if (q1 === "docs") {
    return {
      title: "The Clean Desk Ring",
      hotkey: "Ctrl + Alt",
      summary:
        "Merge multi-file PDFs, draw signatures, convert DOCX to PDF, and pin reference files on top of your editor with instant Undo on every move.",
      steps: ["1. Select PDFs / docs", "2. Merge or Sign locally", "3. Pin Float beside work"],
    };
  }
  if (q1 === "system" || q2 === "custom") {
    return {
      title: "The Quick Tools Power Ring",
      hotkey: "Win + Alt",
      summary:
        "Summon the native non-freezing colour picker, searchable clipboard history, area screenshot tool, Dark/Light toggle, and custom accent switcher anywhere.",
      steps: ["1. Press Win + Alt", "2. Pick HEX or Clipboard", "3. Sync custom accent"],
    };
  }
  return {
    title: "The Studio Image Ring",
    hotkey: "Ctrl + Alt",
    summary:
      "Process shots completely offline with ISNet ONNX background removal, WebP/AVIF conversion, smart compression, and the flat matte Backdrop Studio.",
    steps: ["1. Hold Ctrl + Alt on photo", "2. Run 5.2s local AI cutout", "3. Frame & export PNG"],
  };
}
