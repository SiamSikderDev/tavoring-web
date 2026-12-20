"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Image as ImageIcon,
  Film,
  Music,
  FileText,
  FolderArchive,
  Sparkles,
  Download,
  Play,
  Heart,
} from "lucide-react";
import { TavoRing2D, RingPresetKey } from "./TavoRing2D";

gsap.registerPlugin(ScrollTrigger);

const TOP_WAVE_TILES = [
  { label: "PNG", bg: "#166534", y: 24, image: "/blossom.jpg" },
  { label: "MP4", bg: "#7C3AED", y: 54 },
  { label: "WEBP", bg: "#18181B", y: 34, image: "/wallpaper.jpg" },
  { label: "MOV", bg: "#E4E4E7", y: 12, dark: true },
  { label: "PDF", bg: "#F4F4F5", y: 0, dark: true },
  { label: "M4A", bg: "#DC2626", y: 18 },
  { label: "AVIF", bg: "#D7FF66", y: 42, dark: true },
  { label: "ZIP", bg: "#FACC15", y: 48, dark: true },
  { label: "4K", bg: "#2563EB", y: 20 },
  { label: "SVG", bg: "#0F766E", y: 32 },
];

const BOTTOM_WAVE_TILES = [
  { label: "CUT", bg: "#9333EA", y: 18 },
  { label: "GIF", bg: "#2563EB", y: 8 },
  { label: "TRIM", bg: "#F97316", y: 0 },
  { label: "LUFS", bg: "#18181B", y: 28 },
  { label: "HEX", bg: "#0F172A", y: 44 },
  { label: "CLIP", bg: "#B91C1C", y: 40 },
  { label: "RAW", bg: "#16A34A", y: 24, image: "/blossom.jpg" },
  { label: "X DL", bg: "#0284C7", y: 14 },
  { label: "PIN", bg: "#111113", y: 4, image: "/wallpaper.jpg" },
  { label: "ICO", bg: "#D97706", y: 22 },
];

const DOCK_RINGS: {
  id: RingPresetKey;
  name: string;
  handle: string;
  bg: string;
  icon: React.ElementType;
  sub: string;
  metric: string;
}[] = [
  { id: "image", name: "Image Ring", handle: "@image-ring", bg: "#16A34A", icon: ImageIcon, sub: "ISNet Cutout · 5.2s", metric: "80% smaller" },
  { id: "video", name: "Video Ring", handle: "@video-ring", bg: "#EA580C", icon: Film, sub: "Frame-Exact Trim & Crop", metric: "60fps scrub" },
  { id: "audio", name: "Audio Ring", handle: "@audio-ring", bg: "#E11D48", icon: Music, sub: "Normalize -14 LUFS", metric: "320 kbps" },
  { id: "downloader", name: "4K Downloader", handle: "@alt+rclick", bg: "#F97316", icon: Download, sub: "YouTube · X · TikTok · IG", metric: "2160p MP4" },
  { id: "pdf", name: "PDF Ring", handle: "@pdf-ring", bg: "#111113", icon: FileText, sub: "Merge · Split · Compress", metric: "Zero upload" },
  { id: "files", name: "Files Ring", handle: "@files-ring", bg: "#2563EB", icon: FolderArchive, sub: "Batch Zip & Local Shelf", metric: "Instant" },
  { id: "quick", name: "Quick Tools", handle: "@win+alt", bg: "#7C3AED", icon: Sparkles, sub: "Eyedropper & Clipboard", metric: "Global" },
];

export default function GalleryAndBento() {
  const waveSectionRef = useRef<HTMLElement>(null);
  const gallerySectionRef = useRef<HTMLElement>(null);
  const [activeDockIdx, setActiveDockIdx] = useState(3);
  const [bentoRing, setBentoRing] = useState<RingPresetKey>("quick");

  const activeDock = DOCK_RINGS[activeDockIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ACT 7: Dual Wave Horizontal Parallax Scrub (Sheet 02->03)
      if (waveSectionRef.current) {
        gsap.fromTo(
          ".wave-row-top",
          { x: -65 },
          {
            x: 65,
            ease: "none",
            scrollTrigger: {
              trigger: waveSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
        gsap.fromTo(
          ".wave-row-bottom",
          { x: 65 },
          {
            x: -65,
            ease: "none",
            scrollTrigger: {
              trigger: waveSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }

      // ACT 9: Zoom-Out 5x3 Gallery Explosion (Sheet 03 Frames 18-20 -> Sheet 04 Frames 1-3)
      if (gallerySectionRef.current) {
        gsap.fromTo(
          ".gallery-center-hero",
          { scale: 1.24, y: 30 },
          {
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: gallerySectionRef.current,
              start: "top 80%",
              end: "center center",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          ".gallery-outer-tile",
          { scale: 0.78, opacity: 0.2, y: 45 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: gallerySectionRef.current,
              start: "top 75%",
              end: "center center",
              scrub: 0.7,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      {/* ================================================================= */}
      {/* ACT 7 — SCROLL-PARALLAX DUAL FLOATING TILE WAVES (Sheet 02->03)   */}
      {/* ================================================================= */}
      <section ref={waveSectionRef} className="overflow-hidden py-24 md:py-32">
        <div className="wave-row-top mx-auto flex max-w-[1440px] items-center justify-center gap-4 px-4 pb-10 sm:gap-6">
          {TOP_WAVE_TILES.map((t) => (
            <div
              key={t.label}
              style={{
                backgroundColor: t.bg,
                transform: `translateY(${t.y}px)`,
              }}
              className="card-shadow-soft relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[20px] transition-transform duration-300 hover:scale-110 sm:h-[94px] sm:w-[94px]"
            >
              {t.image && (
                <img
                  src={t.image}
                  alt={t.label}
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
              )}
              <span
                className={`relative z-10 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                  t.image
                    ? "bg-black/55 text-white"
                    : t.dark
                    ? "text-[#111113]"
                    : "text-white"
                }`}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>

        <div className="reveal-up mx-auto flex max-w-[620px] flex-col items-center px-6 py-12 text-center">
          <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111113]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h2 className="text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111113] sm:text-[54px]">
            Every format feels
            <br />
            right at home.
          </h2>
          <p className="mt-4 max-w-[380px] text-[14px] leading-[1.6] text-[#71717A]">
            PNG, WebP, AVIF, MP4, MOV, M4A, PDF, ZIP, and 4K web streams — one
            consistent radial gesture across your entire desktop.
          </p>
        </div>

        <div className="wave-row-bottom mx-auto flex max-w-[1440px] items-center justify-center gap-4 px-4 pt-6 sm:gap-6">
          {BOTTOM_WAVE_TILES.map((t) => (
            <div
              key={t.label}
              style={{
                backgroundColor: t.bg,
                transform: `translateY(${t.y}px)`,
              }}
              className="card-shadow-soft relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[20px] transition-transform duration-300 hover:scale-110 sm:h-[94px] sm:w-[94px]"
            >
              {t.image && (
                <img
                  src={t.image}
                  alt={t.label}
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
              )}
              <span className="relative z-10 rounded-md bg-black/30 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 8 — FULL 2x2 STAGGERED STORY BENTO (Sheet 03 Frames 5-10)     */}
      {/* ================================================================= */}
      <section className="mx-auto w-full max-w-[1220px] px-6 py-20 md:px-10 md:py-28">
        <div className="reveal-up flex flex-col items-center text-center">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
            YOUR WORKFLOW · <span className="text-[#2563EB]">IN MOTION</span>
          </div>
          <h2 className="mt-2 text-[38px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#111113] sm:text-[52px]">
            Every ring action
            <br />
            tells a story.
          </h2>
        </div>

        <div className="reveal-up mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Fanned ISNet Cutout Stack */}
          <div className="card-shadow-soft relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#ECECEF] bg-white p-8">
            <div className="flex items-center justify-between">
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#111113]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111113] text-white">
                  <Play className="h-2.5 w-2.5 fill-white" />
                </span>
                Play Video
              </a>
              <div className="speech-bubble pill-shadow rotate-[7deg] rounded-full bg-[#2563EB] px-3.5 py-1 text-[11px] font-semibold text-white">
                @isnet-ai
              </div>
            </div>

            <div className="relative my-10 flex h-[210px] items-center justify-center">
              <div className="card-shadow absolute h-[165px] w-[138px] -translate-x-8 -rotate-12 rounded-[18px] bg-[#2563EB]" />
              <div className="card-shadow absolute h-[165px] w-[138px] translate-x-6 rotate-6 rounded-[18px] bg-[#FACC15]" />
              <div className="card-shadow relative z-10 h-[175px] w-[148px] overflow-hidden rounded-[18px] border-2 border-white bg-[#111113]">
                <img
                  src="/blossom.jpg"
                  alt="Cutout preview"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#D7FF66] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#111113]">
                  5.2s LOCAL
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
                Trigger, Hover, Done
              </h3>
              <p className="mt-1 text-[13px] text-[#71717A]">
                Zero menus to dig through. Hold Ctrl + Alt, flick toward the petal,
                and release.
              </p>
            </div>
          </div>

          {/* Card 2: EXACT Light White-Petal TavoRing over Botanical Desktop Surface! */}
          <div className="card-shadow-soft flex flex-col overflow-hidden rounded-[26px] border border-[#ECECEF] bg-white">
            <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-[#9FDAB1] px-6 py-8">
              <TavoRing2D
                preset={bentoRing}
                size={250}
                interactive
                showSubPills
              />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {(["quick", "image", "video", "audio", "pdf", "downloader"] as RingPresetKey[]).map(
                  (k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setBentoRing(k)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize transition-all ${
                        bentoRing === k
                          ? "bg-[#111113] text-[#D7FF66]"
                          : "bg-white/85 text-[#111113] hover:bg-white"
                      }`}
                    >
                      {k}
                    </button>
                  )
                )}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
                Your Real Light TavoRing
              </h3>
              <p className="mt-1 text-[13px] text-[#71717A]">
                Hover any white rounded petal to preview its `#D7FF66` Lime highlight
                and flyout sub-options.
              </p>
            </div>
          </div>

          {/* Card 3: Live Audio Waveform & Video Trim */}
          <div className="card-shadow-soft flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#ECECEF] bg-white p-8">
            <div className="flex h-[190px] w-full flex-col justify-between rounded-[20px] bg-[#111214] p-5 text-white">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-white/85">podcast-clip.m4a</span>
                <span className="rounded-full bg-[#D7FF66] px-2.5 py-0.5 font-bold text-[#111214]">
                  -14.0 LUFS
                </span>
              </div>
              <div className="relative flex h-[78px] items-center justify-between gap-1 px-1">
                {Array.from({ length: 30 }).map((_, i) => {
                  const active = i >= 5 && i <= 24;
                  const h = 30 + ((Math.sin(i * 0.7) * 0.5 + 0.5) * 65);
                  return (
                    <span
                      key={i}
                      className={`w-[4px] origin-center rounded-full ${
                        active ? "bg-[#D7FF66]" : "bg-white/20"
                      }`}
                      style={{
                        height: `${h}%`,
                        animation: active
                          ? `bar-breathe ${1.1 + (i % 4) * 0.2}s ease-in-out ${i * 0.04}s infinite`
                          : undefined,
                      }}
                    />
                  );
                })}
                <span className="anim-playhead pointer-events-none absolute bottom-0 top-0 w-[2px] bg-white" />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-white/55">
                <span>00:04.2 — 00:38.6</span>
                <span>FFmpeg Local Trim</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
                Frame-Exact Video &amp; Audio
              </h3>
              <p className="mt-1 text-[13px] text-[#71717A]">
                Trim with live audio preview, normalize loudness, or export crisp GIFs
                without opening a heavy NLE.
              </p>
            </div>
          </div>

          {/* Card 4: Alt + Right-Click 4K Web Downloader */}
          <div className="card-shadow-soft flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#ECECEF] bg-white p-8">
            <div className="flex h-[190px] w-full flex-col justify-between rounded-[20px] bg-[#18191D] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#2563EB] px-3 py-0.5 font-mono text-[10px] font-bold">
                  Alt + Right-Click
                </span>
                <span className="font-mono text-[10px] text-[#D7FF66]">X · YT · TIKTOK · IG</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span>dl.video.2160p.mp4</span>
                  <span className="text-[#D7FF66]">96%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div className="anim-dl-bar h-full rounded-full bg-[#D7FF66]" />
                </div>
              </div>
              <div className="font-mono text-[10px] text-white/60">
                Saved directly to ~/Downloads
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
                4K Web Video Capture
              </h3>
              <p className="mt-1 text-[13px] text-[#71717A]">
                Auto-detects X, YouTube, Instagram, and TikTok streams straight from
                your browser with real-time bottom-right progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 9 — MAGNIFYING DOCK + SCROLL ZOOM-OUT 5x3 GALLERY (12 & 13)   */}
      {/* ================================================================= */}
      <section
        ref={gallerySectionRef}
        id="gallery"
        className="mx-auto w-full max-w-[1220px] px-6 py-20 md:px-10 md:py-28"
      >
        <div className="reveal-up flex flex-col items-center">
          <div className="pill-shadow inline-flex items-center gap-2.5 rounded-[22px] border border-[#ECECEF] bg-white px-4 py-3">
            {DOCK_RINGS.map((ring, idx) => {
              const Icon = ring.icon;
              const isSelected = idx === activeDockIdx;
              return (
                <button
                  key={ring.id}
                  type="button"
                  onClick={() => setActiveDockIdx(idx)}
                  style={{ backgroundColor: isSelected ? ring.bg : "#F4F4F5" }}
                  className={`flex cursor-pointer items-center justify-center rounded-[14px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isSelected
                      ? "h-14 w-14 -translate-y-1.5 text-white card-shadow"
                      : "h-10 w-10 text-[#52525B] hover:h-12 hover:w-12 hover:-translate-y-1 hover:text-[#111113]"
                  }`}
                  title={ring.name}
                >
                  <Icon className={isSelected ? "h-6 w-6" : "h-4 w-4"} />
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[11px] text-[#A1A1AA]">
            CLICK ANY RING ICON TO FOCUS · {activeDock.name.toUpperCase()}
          </p>
        </div>

        {/* Scroll-Scrubbed Zoom-Out 5x3 Gallery */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {DOCK_RINGS.slice(0, 2).map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveDockIdx(idx)}
                style={{ backgroundColor: item.bg }}
                className="gallery-outer-tile flex h-[180px] cursor-pointer flex-col justify-between rounded-[22px] p-4 text-left text-white transition-transform duration-300 hover:scale-[1.03]"
              >
                <Icon className="h-5 w-5 opacity-90" />
                <div>
                  <div className="text-[14px] font-bold">{item.name}</div>
                  <div className="text-[11px] opacity-80">{item.metric}</div>
                </div>
              </button>
            );
          })}

          {/* DOMINANT CENTER ZOOM-OUT HERO CARD */}
          <div
            style={{ backgroundColor: activeDock.bg }}
            className="gallery-center-hero card-shadow relative z-10 col-span-2 row-span-2 flex min-h-[376px] flex-col justify-between overflow-hidden rounded-[26px] p-6 text-white transition-colors duration-500 sm:col-span-1 lg:col-span-1 lg:row-span-2"
          >
            <div className="flex items-start justify-between">
              <div className="speech-bubble -rotate-6 rounded-full bg-black/25 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                {activeDock.handle}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#111113]">
                <Heart className="h-3 w-3 fill-[#111113]" />
                Live
              </span>
            </div>

            <div className="my-4 flex flex-1 items-center justify-center">
              <TavoRing2D preset={activeDock.id} size={184} interactive />
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="TavoRing"
                className="h-9 w-9 rounded-[10px] object-cover"
              />
              <div>
                <div className="text-[15px] font-bold leading-tight">{activeDock.name}</div>
                <div className="text-[11px] opacity-85">{activeDock.sub}</div>
              </div>
            </div>
          </div>

          {DOCK_RINGS.slice(2).map((item, rawIdx) => {
            const idx = rawIdx + 2;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveDockIdx(idx)}
                style={{ backgroundColor: item.bg }}
                className="gallery-outer-tile flex h-[180px] cursor-pointer flex-col justify-between rounded-[22px] p-4 text-left text-white transition-transform duration-300 hover:scale-[1.03]"
              >
                <Icon className="h-5 w-5 opacity-90" />
                <div>
                  <div className="text-[14px] font-bold">{item.name}</div>
                  <div className="text-[11px] opacity-80">{item.metric}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
