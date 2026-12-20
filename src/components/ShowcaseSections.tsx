"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Play,
  Download,
  Scissors,
  Layers,
  Sparkles,
  Plus,
} from "lucide-react";
import { TavoRing2D, RingPresetKey } from "./TavoRing2D";
import { PhysicsIconPit } from "./PhysicsIconPit";
import { WINDOWS_INSTALLER_URL } from "@/lib/downloads";

gsap.registerPlugin(ScrollTrigger);

const CASCADE_ITEMS = [
  {
    id: "isnet",
    title: "ISNet Cutout",
    sub: "5.2s Offline ONNX",
    bg: "#111113",
    image: "/blossom.jpg",
    bubble: "@isnet-ai",
    bubbleBg: "#991B1B",
  },
  {
    id: "backdrop",
    title: "Backdrop Studio",
    sub: "Instant Framing",
    bg: "#F3F4F6",
    image: "/wallpaper.jpg",
  },
  {
    id: "trim",
    title: "Video Trim",
    sub: "Frame-Exact",
    bg: "#18181B",
    badge: "00:04 – 00:38",
  },
  {
    id: "audio",
    title: "Audio -14 LUFS",
    sub: "Loudness Match",
    bg: "#1E3A8A",
    bubble: "@audio-ring",
    bubbleBg: "#111113",
  },
  {
    id: "dl",
    title: "4K Web DL",
    sub: "Alt + Right-Click",
    bg: "#FACC15",
    darkText: true,
    badge: "2160p MP4",
  },
];

const SHOWCASE_SLIDES = [
  {
    id: "demo",
    eyebrow: "LOCAL ENGINE · ZERO CLOUD",
    title: "Gateway to\ninstant workflows.",
    bubble: "@tavoring",
    bg: "#F26A3D",
    label: "Live 1080p Desktop Demo",
    mode: "video" as const,
  },
  {
    id: "ring",
    eyebrow: "EXACT LIGHT RING · 7 PRESETS",
    title: "Hover any petal,\nact in milliseconds.",
    bubble: "@quick-tools",
    bg: "#9ED9B0",
    label: "Interactive Light TavoRing",
    mode: "ring" as const,
  },
  {
    id: "cutout",
    eyebrow: "ISNET ONNX · OFFLINE AI",
    title: "Studio cutouts\nin 5.2 seconds.",
    bubble: "@image-ring",
    bg: "#111113",
    label: "Real ISNet Alpha Mask",
    mode: "cutout" as const,
  },
];

const COMPAT_LOGOS = [
  "Windows 11",
  "macOS",
  "YouTube 4K",
  "X / Twitter",
  "Figma",
  "FFmpeg",
  "ONNX AI",
];

interface MorphCard {
  id: RingPresetKey;
  title: string;
  tag: string;
  bg: string;
  sub: string;
  image?: string;
  darkText?: boolean;
}

const MORPH_CARDS: MorphCard[] = [
  { id: "pdf", title: "PDF Ring", tag: "Merge · Split", bg: "#ECECEF", sub: "Offline Docs", darkText: true },
  { id: "image", title: "Image Ring", tag: "ISNet AI", bg: "#14532D", image: "/blossom.jpg", sub: "5.2s Cutout" },
  { id: "audio", title: "Audio Ring", tag: "-14 LUFS", bg: "#FACC15", sub: "Normalize · MP3", darkText: true },
  { id: "video", title: "Video Ring", tag: "FFmpeg", bg: "#1E293B", image: "/wallpaper.jpg", sub: "Trim · Crop" },
  { id: "files", title: "Files Ring", tag: "Batch", bg: "#EA580C", sub: "Zip · Shelf" },
  { id: "downloader", title: "4K Web DL", tag: "Alt+R-Click", bg: "#2563EB", sub: "YouTube · X" },
];

export default function ShowcaseSections() {
  const cascadeSectionRef = useRef<HTMLElement>(null);
  const morphContainerRef = useRef<HTMLDivElement>(null);
  const [cascadeShift, setCascadeShift] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeRingPreset, setActiveRingPreset] = useState<RingPresetKey>("quick");
  const [morphProgress, setMorphProgress] = useState(0);
  const [folderTab, setFolderTab] = useState<"files" | "system">("files");

  const slide = SHOWCASE_SLIDES[slideIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ACT 2: Scroll-triggered cascade entrance on inner wrapper (never conflicts with outer translateX/Y or gets stuck at opacity:0)
      if (cascadeSectionRef.current) {
        gsap.fromTo(
          ".cascade-card-inner",
          { y: 36, scale: 0.9 },
          {
            y: 0,
            scale: 1,
            stagger: 0.07,
            duration: 0.75,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: cascadeSectionRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      // ACT 5 & 6: 3-STAGE SCROLL-SCRUBBED MORPH (Sheet 02 Frames 4-17)
      // 0.00 -> 0.32: Center Manifesto + Fanned Stack
      // 0.32 -> 0.66: Giant Diagonal Staircase across full viewport
      // 0.66 -> 1.00: Snap into 3x2 Folder-Tab Grid + Matter.js Gravity Icons!
      if (morphContainerRef.current) {
        ScrollTrigger.create({
          trigger: morphContainerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => {
            setMorphProgress(self.progress);
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Compute smooth interpolation weights for the 3 morph stages
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const tStair = clamp((morphProgress - 0.18) / 0.34); // 0 -> 1: center stack -> diagonal staircase
  const tGrid = clamp((morphProgress - 0.58) / 0.32); // 0 -> 1: diagonal staircase -> 3x2 folder grid

  const manifestoOpacity = 1 - clamp((morphProgress - 0.14) / 0.18);
  const folderChromeOpacity = clamp((morphProgress - 0.62) / 0.22);

  return (
    <div className="w-full">
      {/* ================================================================= */}
      {/* ACT 2 — SPLIT HEADLINE + SCROLL-UNFURLING CASCADE (Sheet 01 9-13) */}
      {/* ================================================================= */}
      <section
        ref={cascadeSectionRef}
        id="rings-cascade"
        className="mx-auto w-full max-w-[1220px] px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="reveal-up flex flex-col items-start lg:col-span-5">
            <h2 className="text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111113] sm:text-[52px]">
              Hold Ctrl + Alt,
              <br />
              <span className="text-[#991B1B]">&amp; transform files</span>
              <br />
              in one gesture.
            </h2>

            <p className="mt-6 max-w-[360px] text-[14px] leading-[1.65] text-[#71717A]">
              TavoRing detects what is under your cursor — images, videos, audio,
              PDFs, or browser streams — and opens the exact local radial ring you
              need.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={WINDOWS_INSTALLER_URL}
                className="flex h-[40px] items-center rounded-full bg-[#111113] px-6 text-[13px] font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Download Free
              </a>
              <a
                href="#morph-stage"
                className="flex h-[40px] items-center rounded-full bg-[#F4F4F5] px-5 text-[13px] font-medium text-[#52525B] transition-colors hover:bg-[#E4E4E7] hover:text-[#111113]"
              >
                Read more
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-7">
            <div className="relative flex w-full items-center justify-start overflow-visible py-10 pl-2 sm:pl-6">
              {CASCADE_ITEMS.map((item, idx) => {
                const pos = (idx + cascadeShift) % CASCADE_ITEMS.length;
                const xOffset = pos * 92;
                const yOffset = pos * 26 - 48;

                return (
                  <div
                    key={item.id}
                    onClick={() => setCascadeShift((s) => (s + 1) % CASCADE_ITEMS.length)}
                    style={{
                      transform: `translateX(${xOffset}px) translateY(${yOffset}px)`,
                      zIndex: pos + 1,
                    }}
                    className="group absolute left-0 h-[168px] w-[168px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 sm:h-[188px] sm:w-[188px]"
                  >
                    <div className="cascade-card-inner relative h-full w-full">
                    {item.bubble && (
                      <div
                        style={{ backgroundColor: item.bubbleBg }}
                        className="speech-bubble pill-shadow pointer-events-none absolute -top-9 left-1/2 z-30 w-max -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                      >
                        {item.bubble}
                      </div>
                    )}

                    <div
                      style={{ background: item.bg }}
                      className="card-shadow relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-black/5 p-4"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
                        />
                      )}

                      <div className="relative z-10 flex justify-between">
                        {item.badge ? (
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                              item.darkText
                                ? "bg-black/10 text-[#111113]"
                                : "bg-white/15 text-white backdrop-blur-sm"
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : (
                          <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF66]" />
                        )}
                      </div>

                      <div
                        className={`relative z-10 rounded-[12px] p-2 ${
                          item.image
                            ? "bg-black/55 text-white backdrop-blur-sm"
                            : item.darkText
                            ? "text-[#111113]"
                            : "text-white"
                        }`}
                      >
                        <div className="text-[14px] font-bold leading-tight">{item.title}</div>
                        <div className="text-[10px] opacity-80">{item.sub}</div>
                      </div>
                    </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="absolute right-0 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-1.5">
              <button
                type="button"
                aria-label="Previous card"
                onClick={() =>
                  setCascadeShift((s) => (s - 1 + CASCADE_ITEMS.length) % CASCADE_ITEMS.length)
                }
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#52525B] transition-colors hover:border-[#111113] hover:text-[#111113]"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next card"
                onClick={() => setCascadeShift((s) => (s + 1) % CASCADE_ITEMS.length)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#52525B] transition-colors hover:border-[#111113] hover:text-[#111113]"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 3 — FULL-WIDTH EDITORIAL FEATURE BANNER (Sheet 01 14-20)      */}
      {/* ================================================================= */}
      <section
        id="showcase"
        className="mx-auto w-full max-w-[1220px] px-6 py-16 md:px-10 md:py-24"
      >
        <div className="reveal-up flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              {slide.eyebrow}
            </div>
            <h2 className="mt-2 whitespace-pre-line text-[38px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111113] sm:text-[48px]">
              {slide.title}
            </h2>
          </div>

          <div className="speech-bubble pill-shadow rotate-[6deg] rounded-full bg-[#111113] px-4 py-1.5 text-[12px] font-semibold text-white">
            {slide.bubble}
          </div>
        </div>

        <div
          style={{ backgroundColor: slide.bg }}
          className="reveal-up card-shadow relative mt-8 flex h-[420px] w-full items-center justify-center overflow-hidden rounded-[26px] transition-colors duration-500 sm:h-[470px]"
        >
          <div className="absolute left-6 top-6 z-20 flex flex-col gap-1">
            <span className="h-5 w-6 rounded-t-full rounded-b-sm bg-white" />
            <span className="h-5 w-6 rounded-b-full rounded-t-sm bg-[#111113]" />
          </div>

          <div className="absolute right-6 top-6 z-20 flex items-center gap-1.5">
            {SHOWCASE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  idx === slideIdx ? "w-5 bg-white" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>

          {slide.mode === "video" && (
            <video
              src="/demo.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          )}

          {slide.mode === "ring" && (
            <div className="flex flex-col items-center justify-center gap-5 p-6">
              <TavoRing2D
                preset={activeRingPreset}
                size={270}
                interactive
                showSubPills
              />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {(["quick", "image", "video", "audio", "pdf", "files", "downloader"] as RingPresetKey[]).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveRingPreset(key)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-all ${
                        activeRingPreset === key
                          ? "bg-[#111113] text-[#D7FF66]"
                          : "bg-white/80 text-[#111113] hover:bg-white"
                      }`}
                    >
                      {key}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {slide.mode === "cutout" && (
            <div className="relative h-full w-full overflow-hidden">
              <div className="checker-dark absolute inset-0" />
              <img
                src="/blossom-cutout.png"
                alt="ISNet Cutout"
                className="relative z-10 mx-auto h-full max-h-[420px] w-auto object-contain py-6"
              />
              <div className="anim-scan-clip absolute inset-0 z-20">
                <img
                  src="/blossom.jpg"
                  alt="Original"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="anim-scan-line pointer-events-none absolute bottom-0 top-0 z-30 w-[2px] bg-[#D7FF66]">
                <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-[#D7FF66] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#111113]">
                  ISNET AI
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setSlideIdx((i) => (i + 1) % SHOWCASE_SLIDES.length)}
            className="pill-shadow absolute bottom-6 left-6 z-20 flex h-[34px] cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-[12px] font-semibold text-[#111113] transition-transform hover:scale-105"
          >
            <Play className="h-3 w-3 fill-[#111113]" />
            <span>{slide.label}</span>
          </button>

          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length)
              }
              className="pill-shadow flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#111113] transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setSlideIdx((i) => (i + 1) % SHOWCASE_SLIDES.length)}
              className="pill-shadow flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#111113] transition-transform hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 4 — "BUILT FOR YOUR STACK" MINIMAL STRIP (Sheet 02 1-3)       */}
      {/* ================================================================= */}
      <section className="mx-auto w-full max-w-[1220px] px-6 py-12 md:px-10">
        <div className="reveal-up flex flex-col gap-7">
          <div>
            <h3 className="text-[28px] font-semibold tracking-[-0.03em] text-[#111113]">
              Built for your <span className="text-[#A1A1AA]">everyday stack.</span>
            </h3>
            <p className="mt-1 text-[13px] text-[#71717A]">
              Native local binaries with zero cloud latency or format friction.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border-y border-[#ECECEF] py-6">
            {COMPAT_LOGOS.map((name) => (
              <span
                key={name}
                className="text-[16px] font-semibold tracking-[-0.02em] text-[#A1A1AA] transition-colors hover:text-[#111113]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 5 & 6 — 3-STAGE SCROLL-PINNED MORPH (Sheet 02 Frames 4–17)    */}
      {/* Stage 1: Center Stack + Manifesto                                 */}
      {/* Stage 2: Giant Diagonal Staircase across full viewport            */}
      {/* Stage 3: Snap into 3x2 Folder Grid + Matter.js Gravity Icon Pit   */}
      {/* ================================================================= */}
      <section
        id="morph-stage"
        ref={morphContainerRef}
        className="relative w-full"
        style={{ height: "270vh" }}
      >
        <div className="sticky top-[68px] flex h-[calc(100vh-68px)] min-h-[640px] w-full items-center justify-center overflow-hidden px-6 md:px-10">
          <div className="relative mx-auto flex h-full max-h-[660px] w-full max-w-[1200px] items-center justify-center">
            {/* STAGE 1 LAYER: Center Editorial Manifesto */}
            <div
              style={{
                opacity: manifestoOpacity,
                transform: `scale(${0.96 + manifestoOpacity * 0.04})`,
                pointerEvents: manifestoOpacity > 0.2 ? "auto" : "none",
              }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-150"
            >
              <div className="mb-[170px] flex w-full max-w-[660px] items-center justify-between px-4">
                <div className="speech-bubble pill-shadow -rotate-6 rounded-full bg-[#111113] px-3.5 py-1 text-[11px] font-semibold text-white">
                  @ctrl+alt
                </div>
                <div className="speech-bubble pill-shadow rotate-6 rounded-full bg-[#2563EB] px-3.5 py-1 text-[11px] font-semibold text-white">
                  @alt+rclick
                </div>
              </div>

              <p className="max-w-[820px] text-[26px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111113] sm:text-[36px]">
                Whether you&apos;re trimming 4K footage / or stripping backgrounds{" "}
                <span className="font-semibold text-[#10B981]">locally</span>{" "}
                <span className="mx-1 inline-flex h-8 w-8 translate-y-1.5 items-center justify-center rounded-xl bg-[#111113] text-[#D7FF66]">
                  <Layers className="h-4 w-4" />
                </span>{" "}
                <span className="text-[#A1A1AA]">TavoRing connects every file to one </span>
                <span className="mx-1 inline-flex h-8 w-8 translate-y-1.5 items-center justify-center rounded-lg bg-[#F97316] text-white">
                  <Download className="h-4 w-4" />
                </span>{" "}
                <span className="text-[#A1A1AA]">instant ring.</span>
              </p>

              <div className="mt-6 flex items-center gap-2.5">
                {[Scissors, Layers, Sparkles].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#52525B]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                ))}
              </div>
            </div>

            {/* STAGE 3 LAYER: Left Copy + REAL MATTER.JS GRAVITY ICON PIT + Right Folder Chrome */}
            <div
              style={{
                opacity: folderChromeOpacity,
                pointerEvents: folderChromeOpacity > 0.35 ? "auto" : "none",
              }}
              className="absolute inset-0 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              {/* Left Column + Gravity Physics Icons (Sheet 02 Frames 13-17) */}
              <div className="flex flex-col items-start lg:col-span-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111113]">
                  <Layers className="h-3.5 w-3.5" />
                </span>
                <h2 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#111113] sm:text-[42px]">
                  One ring for
                  <br />
                  every file workflow.
                </h2>
                <p className="mt-3 max-w-[350px] text-[14px] leading-[1.6] text-[#71717A]">
                  Every file type snaps into its own curated 8-petal ring. Move
                  your cursor across the icons below to bounce them.
                </p>
                <a
                  href="#gallery"
                  className="mt-5 inline-flex h-[34px] items-center rounded-full border border-[#E4E4E7] bg-white px-4 text-[12px] font-semibold text-[#111113] transition-colors hover:border-[#111113]"
                >
                  Explore all 7
                </a>

                {/* Real Matter.js 2D Gravity Physics Pit! */}
                {folderChromeOpacity > 0.25 && (
                  <div className="mt-6 w-full max-w-[360px]">
                    <PhysicsIconPit count={8} ballSize={48} className="h-[175px] w-full" />
                  </div>
                )}
              </div>

              {/* Right Column: Folder-Tab Chrome Backdrop (the 6 cards snap right into its body!) */}
              <div className="hidden h-[500px] lg:col-span-7 lg:block">
                <div className="card-shadow flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-[#ECECEF] bg-white">
                  <div className="flex items-center justify-between bg-[#FAFAFA] px-6 py-3.5">
                    <button
                      type="button"
                      onClick={() => setFolderTab("files")}
                      className={`cursor-pointer text-[15px] font-semibold ${
                        folderTab === "files" ? "text-[#111113]" : "text-[#A1A1AA]"
                      }`}
                    >
                      File Rings
                    </button>
                    <button
                      type="button"
                      onClick={() => setFolderTab((t) => (t === "files" ? "system" : "files"))}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E4E4E7] bg-white px-3 py-1 text-[11px] font-semibold text-[#111113]"
                    >
                      <Plus className="h-3 w-3" />
                      Switch
                    </button>
                  </div>
                  <div className="bg-[#FAFAFA] pt-1">
                    <div className="flex items-center justify-between rounded-t-[20px] bg-[#111113] px-6 py-3 text-white">
                      <span className="text-[14px] font-semibold">
                        {folderTab === "files" ? "Personal · 6 Core Rings" : "System & Web · Active"}
                      </span>
                      <span className="font-mono text-[10px] text-[#D7FF66]">100% LOCAL</span>
                    </div>
                  </div>
                  <div className="flex-1 bg-white" />
                </div>
              </div>
            </div>

            {/* THE 6 MORPHING CARDS: Center Stack -> Giant Diagonal Staircase -> 3x2 Folder Grid */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {MORPH_CARDS.map((card, i) => {
                // Stage 1: Tight tilted center stack above manifesto
                const s1X = (i - 2.5) * 14;
                const s1Y = -105 + Math.abs(i - 2.5) * 4;
                const s1Rot = (i - 2.5) * 4.5;
                const s1Scale = 0.86;

                // Stage 2: Giant Diagonal Staircase across the full viewport (Sheet 02 Frames 9-11!)
                const s2X = -340 + i * 136;
                const s2Y = -145 + i * 58;
                const s2Rot = -4 + i * 1.6;
                const s2Scale = 1.02;

                // Stage 3: Snap cleanly into the 3x2 Grid inside the right Folder Window!
                const col = i % 3;
                const row = Math.floor(i / 3);
                const s3X = 68 + col * 194;
                const s3Y = -36 + row * 190;
                const s3Rot = 0;
                const s3Scale = 0.94;

                // Two-phase linear interpolation: S1 -> S2 -> S3
                const x12 = s1X + (s2X - s1X) * tStair;
                const y12 = s1Y + (s2Y - s1Y) * tStair;
                const r12 = s1Rot + (s2Rot - s1Rot) * tStair;
                const sc12 = s1Scale + (s2Scale - s1Scale) * tStair;

                const finalX = x12 + (s3X - x12) * tGrid;
                const finalY = y12 + (s3Y - y12) * tGrid;
                const finalRot = r12 + (s3Rot - r12) * tGrid;
                const finalScale = sc12 + (s3Scale - sc12) * tGrid;

                return (
                  <div
                    key={card.id}
                    style={{
                      backgroundColor: card.bg,
                      transform: `translate3d(${finalX}px, ${finalY}px, 0) rotate(${finalRot}deg) scale(${finalScale})`,
                      zIndex: 10 + i,
                    }}
                    className="card-shadow pointer-events-auto absolute flex h-[176px] w-[176px] flex-col justify-between overflow-hidden rounded-[20px] border border-black/5 p-3.5 will-change-transform"
                  >
                    {card.image && (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                    )}
                    <div className="relative z-10 flex justify-end">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold ${
                          card.darkText && !card.image
                            ? "bg-black/10 text-[#111113]"
                            : "bg-black/35 text-white backdrop-blur-sm"
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>
                    <div
                      className={`relative z-10 rounded-[10px] p-2 ${
                        card.image
                          ? "bg-black/55 text-white backdrop-blur-sm"
                          : card.darkText
                          ? "text-[#111113]"
                          : "text-white"
                      }`}
                    >
                      <div className="text-[13px] font-bold leading-tight">{card.title}</div>
                      <div className="text-[10px] opacity-80">{card.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
