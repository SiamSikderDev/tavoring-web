"use client";

import React, { useState } from "react";
import {
  Clipboard,
  Crop,
  Download,
  FileText,
  Film,
  FolderArchive,
  Grid2x2,
  Image as ImageIcon,
  Layers,
  Moon,
  Music,
  Pipette,
  Scan,
  Scissors,
  Sliders,
  SlidersHorizontal,
  Sparkles,
  ToggleLeft,
  Wand2,
  Zap,
  AppWindow,
} from "lucide-react";

export type RingPresetKey =
  | "quick"
  | "image"
  | "video"
  | "audio"
  | "pdf"
  | "files"
  | "downloader";

export interface RingPreset {
  key: RingPresetKey;
  title: string;
  shortcut: string;
  petals: { label: string; icon: React.ElementType; subs?: string[] }[];
}

export const RING_PRESETS: Record<RingPresetKey, RingPreset> = {
  quick: {
    key: "quick",
    title: "Quick Tools",
    shortcut: "Win + Alt",
    petals: [
      { label: "Clipboard", icon: Clipboard, subs: ["History", "Clear"] },
      { label: "Screenshot", icon: Scan, subs: ["Area", "Window", "Full"] },
      { label: "Focus", icon: AppWindow, subs: ["Dim", "Single"] },
      { label: "Awake", icon: Zap, subs: ["1h", "∞"] },
      { label: "Apps", icon: Grid2x2 },
      { label: "Dark Mode", icon: Moon },
      { label: "Music", icon: Music },
      { label: "Utilities", icon: ToggleLeft, subs: ["Color", "Lock"] },
    ],
  },
  image: {
    key: "image",
    title: "Image Ring",
    shortcut: "Ctrl + Alt",
    petals: [
      { label: "Remove BG", icon: Layers, subs: ["ISNet AI", "PNG"] },
      { label: "Convert", icon: Sliders, subs: ["WebP", "AVIF", "PNG", "JPG"] },
      { label: "Compress", icon: Download, subs: ["80%", "60%", "Tiny"] },
      { label: "Crop", icon: Crop, subs: ["1:1", "16:9", "Free"] },
      { label: "Backdrop", icon: Sparkles },
      { label: "Annotate", icon: Wand2 },
      { label: "Color Pick", icon: Pipette },
      { label: "Pin Float", icon: ImageIcon },
    ],
  },
  video: {
    key: "video",
    title: "Video Ring",
    shortcut: "Ctrl + Alt",
    petals: [
      { label: "Trim", icon: Scissors, subs: ["Preview", "Lossless"] },
      { label: "Compress", icon: Download, subs: ["1080p", "720p", "8MB"] },
      { label: "To GIF", icon: Sparkles, subs: ["15fps", "30fps"] },
      { label: "Crop", icon: Crop, subs: ["9:16", "16:9", "1:1"] },
      { label: "Extract Audio", icon: Music },
      { label: "Mute", icon: ToggleLeft },
      { label: "Speed", icon: Zap },
      { label: "Convert", icon: Film },
    ],
  },
  audio: {
    key: "audio",
    title: "Audio Ring",
    shortcut: "Ctrl + Alt",
    petals: [
      { label: "Normalize", icon: SlidersHorizontal, subs: ["-14 LUFS", "-16 LUFS"] },
      { label: "Trim", icon: Scissors, subs: ["Wave"] },
      { label: "Convert", icon: Music, subs: ["MP3", "WAV", "M4A", "FLAC"] },
      { label: "Compress", icon: Download, subs: ["320k", "192k"] },
      { label: "Fade", icon: Sparkles },
      { label: "Speed", icon: Zap },
      { label: "Mono", icon: ToggleLeft },
      { label: "Meta", icon: FileText },
    ],
  },
  pdf: {
    key: "pdf",
    title: "PDF Ring",
    shortcut: "Ctrl + Alt",
    petals: [
      { label: "Merge", icon: Layers, subs: ["Combine"] },
      { label: "Split", icon: Scissors, subs: ["Pages"] },
      { label: "Compress", icon: Download, subs: ["Screen", "Print"] },
      { label: "To Images", icon: ImageIcon, subs: ["PNG", "JPG"] },
      { label: "Rotate", icon: Sliders },
      { label: "Extract", icon: FileText },
      { label: "Protect", icon: ToggleLeft },
      { label: "Preview", icon: Scan },
    ],
  },
  files: {
    key: "files",
    title: "Files Ring",
    shortcut: "Ctrl + Alt",
    petals: [
      { label: "Zip", icon: FolderArchive, subs: ["ZIP", "7Z"] },
      { label: "Rename", icon: FileText },
      { label: "Copy Path", icon: Clipboard },
      { label: "Pin Shelf", icon: Layers },
      { label: "Share", icon: Sparkles },
      { label: "Hash", icon: Sliders },
      { label: "Move", icon: AppWindow },
      { label: "Clean", icon: Zap },
    ],
  },
  downloader: {
    key: "downloader",
    title: "4K Web DL",
    shortcut: "Alt + R-Click",
    petals: [
      { label: "2160p 4K", icon: Download, subs: ["MP4", "MKV"] },
      { label: "1080p HD", icon: Film, subs: ["60fps", "30fps"] },
      { label: "Audio Only", icon: Music, subs: ["MP3", "M4A"] },
      { label: "Best Auto", icon: Zap },
      { label: "720p Fast", icon: Sliders },
      { label: "Thumb", icon: ImageIcon },
      { label: "Copy URL", icon: Clipboard },
      { label: "Subs", icon: FileText },
    ],
  },
};

const CX = 150;
const CY = 150;
const SHELL_R = 126;
const PETAL_R = 122;
const PETAL_INNER_R = 46;
const HOLE_R = 42;
const ICON_R = 85;

/** Exact rounded-corner annular-sector ("pie petal") path from RadialMenu.tsx */
function roundedPetalPath(i: number): string {
  const gapDeg = 2.8;
  const crO = 11;
  const crI = 7.5;
  const deg = (d: number) => (d * Math.PI) / 180;
  const pt = (rad: number, ang: number): [number, number] => [
    +(CX + rad * Math.cos(ang)).toFixed(2),
    +(CY + rad * Math.sin(ang)).toFixed(2),
  ];

  const a0 = deg(-90 + i * 45 + gapDeg / 2);
  const a1 = deg(-90 + (i + 1) * 45 - gapDeg / 2);
  const dO = crO / PETAL_R;
  const dI = crI / PETAL_INNER_R;

  const p1 = pt(PETAL_R, a0 + dO);
  const p2 = pt(PETAL_R, a1 - dO);
  const p2c = pt(PETAL_R, a1);
  const p3 = pt(PETAL_R - crO, a1);
  const p4 = pt(PETAL_INNER_R + crI, a1);
  const p4c = pt(PETAL_INNER_R, a1);
  const p5 = pt(PETAL_INNER_R, a1 - dI);
  const p6 = pt(PETAL_INNER_R, a0 + dI);
  const p6c = pt(PETAL_INNER_R, a0);
  const p7 = pt(PETAL_INNER_R + crI, a0);
  const p8 = pt(PETAL_R - crO, a0);
  const p8c = pt(PETAL_R, a0);

  return [
    `M ${p1[0]} ${p1[1]}`,
    `A ${PETAL_R} ${PETAL_R} 0 0 1 ${p2[0]} ${p2[1]}`,
    `Q ${p2c[0]} ${p2c[1]} ${p3[0]} ${p3[1]}`,
    `L ${p4[0]} ${p4[1]}`,
    `Q ${p4c[0]} ${p4c[1]} ${p5[0]} ${p5[1]}`,
    `A ${PETAL_INNER_R} ${PETAL_INNER_R} 0 0 0 ${p6[0]} ${p6[1]}`,
    `Q ${p6c[0]} ${p6c[1]} ${p7[0]} ${p7[1]}`,
    `L ${p8[0]} ${p8[1]}`,
    `Q ${p8c[0]} ${p8c[1]} ${p1[0]} ${p1[1]}`,
    "Z",
  ].join(" ");
}

const PETAL_PATHS = Array.from({ length: 8 }, (_, i) => roundedPetalPath(i));

const SHELL_DONUT_PATH = [
  `M ${CX - SHELL_R} ${CY}`,
  `A ${SHELL_R} ${SHELL_R} 0 1 0 ${CX + SHELL_R} ${CY}`,
  `A ${SHELL_R} ${SHELL_R} 0 1 0 ${CX - SHELL_R} ${CY}`,
  "Z",
  `M ${CX - HOLE_R} ${CY}`,
  `A ${HOLE_R} ${HOLE_R} 0 1 1 ${CX + HOLE_R} ${CY}`,
  `A ${HOLE_R} ${HOLE_R} 0 1 1 ${CX - HOLE_R} ${CY}`,
  "Z",
].join(" ");

interface TavoRing2DProps {
  preset?: RingPresetKey;
  activePetal?: number | null;
  size?: number;
  interactive?: boolean;
  onSelectPetal?: (idx: number) => void;
  showSubPills?: boolean;
}

export function TavoRing2D({
  preset = "quick",
  activePetal = null,
  size = 280,
  interactive = true,
  onSelectPetal,
  showSubPills = false,
}: TavoRing2DProps) {
  const [hovered, setHovered] = useState<number | null>(activePetal);
  const [waves, setWaves] = useState<{ id: number; x: number; y: number }[]>([]);
  const [popping, setPopping] = useState(false);
  const ring = RING_PRESETS[preset];
  const currentIdx = interactive ? hovered : activePetal;
  const activeItem = currentIdx !== null ? ring.petals[currentIdx] : null;
  const uid = React.useId().replace(/:/g, "");

  const triggerWave = (x: number, y: number) => {
    const id = Date.now() + Math.random();
    setWaves((prev) => [...prev.slice(-2), { id, x, y }]);
    setPopping(true);
    window.setTimeout(() => setPopping(false), 380);
    window.setTimeout(() => {
      setWaves((prev) => prev.filter((w) => w.id !== id));
    }, 620);
  };

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Optional Sub-Option Pills when hovering a petal */}
      {showSubPills && activeItem?.subs && (
        <div className="mb-3 flex items-center gap-1.5">
          {activeItem.subs.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerWave(size / 2, size * 0.16);
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-all active:scale-95 ${
                i === 0
                  ? "border-[#111214] bg-[#D7FF66] text-[#111214]"
                  : "border-[#D8DBD4] bg-white text-[#111214] hover:bg-[#D7FF66]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div
        className={`relative ${popping ? "web-ring-pop-pulse" : ""}`}
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 300 300"
          width={size}
          height={size}
          className="overflow-visible drop-shadow-[0_14px_30px_rgba(17,18,20,0.10)]"
        >
          <defs>
            <clipPath id={`ring-clip-${uid}`} clipPathUnits="objectBoundingBox">
              <path
                d={SHELL_DONUT_PATH}
                clipRule="evenodd"
                transform="scale(0.0033333333)"
              />
            </clipPath>
            <linearGradient id={`ring-prism-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D7FF66" />
              <stop offset="28%" stopColor="#38BDF8" />
              <stop offset="56%" stopColor="#A855F7" />
              <stop offset="82%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#D7FF66" />
            </linearGradient>
          </defs>

          {/* Hollow outer shell ring (#D8DBD4 exact light mode) */}
          <path d={SHELL_DONUT_PATH} fill="#D8DBD4" fillRule="evenodd" />

          {/* 8 Pure-White Rounded-Corner Petals */}
          {PETAL_PATHS.map((d, i) => {
            const isActive = currentIdx === i;
            const midDeg = -90 + 22.5 + i * 45;
            const rad = (midDeg * Math.PI) / 180;
            const ix = CX + ICON_R * Math.cos(rad);
            const iy = CY + ICON_R * Math.sin(rad);
            const Icon = ring.petals[i].icon;

            return (
              <g
                key={i}
                onMouseEnter={() => {
                  if (interactive) {
                    setHovered(i);
                    onSelectPetal?.(i);
                  }
                }}
                onMouseLeave={() => {
                  if (interactive) setHovered(activePetal);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerWave((ix / 300) * size, (iy / 300) * size);
                  onSelectPetal?.(i);
                }}
                className={interactive ? "cursor-pointer" : undefined}
              >
                <path
                  d={d}
                  fill={isActive ? "#D7FF66" : "#FFFFFF"}
                  className="transition-colors duration-200"
                />
                <g transform={`translate(${ix - 10}, ${iy - 10})`}>
                  <Icon
                    width={20}
                    height={20}
                    stroke="#111214"
                    strokeWidth={1.85}
                  />
                </g>
              </g>
            );
          })}

          {/* Prismatic rim flash on click */}
          {waves.map((w) => (
            <g key={`rim-${w.id}`} className="pointer-events-none">
              <circle
                cx={CX}
                cy={CY}
                r={SHELL_R - 1.5}
                fill="none"
                stroke={`url(#ring-prism-${uid})`}
                className="web-ring-rim-prism"
              />
              <circle
                cx={CX}
                cy={CY}
                r={HOLE_R + 1}
                fill="none"
                stroke={`url(#ring-prism-${uid})`}
                className="web-ring-rim-prism"
              />
            </g>
          ))}
        </svg>

        {/* Clipped Liquid Iridescent Gradient Shockwave sweeping across the ring */}
        {waves.length > 0 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `url(#ring-clip-${uid})` }}
          >
            {waves.map((w) => (
              <div key={w.id} className="absolute inset-0">
                <div
                  className="web-ring-wave-prism absolute rounded-full"
                  style={{
                    left: w.x,
                    top: w.y,
                    width: size * 0.85,
                    height: size * 0.85,
                    background:
                      "radial-gradient(circle, transparent 28%, rgba(215,255,102,0.85) 44%, rgba(56,189,248,0.85) 56%, rgba(168,85,247,0.88) 68%, rgba(251,113,133,0.82) 78%, transparent 90%)",
                  }}
                />
                <div
                  className="web-ring-wave-specular absolute rounded-full"
                  style={{
                    left: w.x,
                    top: w.y,
                    width: size * 0.78,
                    height: size * 0.78,
                    background:
                      "radial-gradient(circle, transparent 42%, rgba(255,255,255,0.88) 54%, rgba(215,255,102,0.65) 62%, transparent 74%)",
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Hollow center floating white capsule pill (Exact screenshot reference!) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="flex items-center justify-center rounded-full border border-[#D8DBD4]/80 bg-white px-3.5 py-1.5 shadow-[0_4px_12px_rgba(17,18,20,0.08)]">
            <span className="whitespace-nowrap text-[11px] font-semibold tracking-[-0.01em] text-[#111214]">
              {activeItem ? activeItem.label : ring.title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
