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
  Command,
  ArrowDown,
} from "lucide-react";
import { TavoRing2D, RingPresetKey } from "./TavoRing2D";
import {
  MAC_ARM64_INSTALLER_URL,
  WINDOWS_INSTALLER_URL,
} from "@/lib/downloads";

gsap.registerPlugin(ScrollTrigger);

interface DeckCard {
  id: RingPresetKey;
  num: string;
  title: string;
  tag: string;
  bg: string;
  textColor: string;
  accent: string;
  image?: string;
  subtitle: string;
  icon: React.ElementType;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: "downloader",
    num: "07",
    title: "4K Web DL",
    tag: "Alt + R-Click",
    bg: "linear-gradient(145deg, #EF4444 0%, #B91C1C 100%)",
    textColor: "#FFFFFF",
    accent: "#FCA5A5",
    subtitle: "YouTube · X · TikTok",
    icon: Download,
  },
  {
    id: "pdf",
    num: "04",
    title: "PDF Ring",
    tag: "Ctrl + Alt",
    bg: "linear-gradient(145deg, #2563EB 0%, #1D4ED8 100%)",
    textColor: "#FFFFFF",
    accent: "#93C5FD",
    subtitle: "Merge · Split · Compress",
    icon: FileText,
  },
  {
    id: "files",
    num: "05",
    title: "Files Ring",
    tag: "Ctrl + Alt",
    bg: "linear-gradient(145deg, #FACC15 0%, #EAB308 100%)",
    textColor: "#111214",
    accent: "#111214",
    subtitle: "Zip · Rename · Shelf",
    icon: FolderArchive,
  },
  {
    id: "quick",
    num: "06",
    title: "Quick Tools",
    tag: "Win + Alt",
    bg: "linear-gradient(145deg, #A7E3B8 0%, #7AC994 100%)",
    textColor: "#111214",
    accent: "#111214",
    subtitle: "Hover any petal",
    icon: Sparkles,
  },
  {
    id: "audio",
    num: "03",
    title: "Audio Ring",
    tag: "Ctrl + Alt",
    bg: "linear-gradient(145deg, #F97316 0%, #EA580C 100%)",
    textColor: "#FFFFFF",
    accent: "#FED7AA",
    subtitle: "-14 LUFS · Trim · MP3",
    icon: Music,
  },
  {
    id: "video",
    num: "02",
    title: "Video Ring",
    tag: "Ctrl + Alt",
    bg: "linear-gradient(145deg, #18181B 0%, #27272A 100%)",
    textColor: "#FFFFFF",
    accent: "#D7FF66",
    image: "/wallpaper.jpg",
    subtitle: "Trim · Crop · GIF",
    icon: Film,
  },
  {
    id: "image",
    num: "01",
    title: "Image Ring",
    tag: "ISNet AI",
    bg: "linear-gradient(145deg, #166534 0%, #14532D 100%)",
    textColor: "#FFFFFF",
    accent: "#D7FF66",
    image: "/blossom.jpg",
    subtitle: "5.2s Local Cutout",
    icon: ImageIcon,
  },
];

const HERO_LINE_1 = ["One", "radial", "ring", "for"];
const HERO_LINE_2 = ["every", "masterpiece."];

export default function RingDeckHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckWrapRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(3); // Center card: Quick Tools (real Light TavoRing!)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const activeCard = DECK_CARDS[activeIdx];

  // Infinite auto-shuffle every 2.4s (pauses cleanly while user hovers/interacts with the deck)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DECK_CARDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Word-by-word editorial headline reveal (Sheet 01 Frames 1-3)
      gsap.from(".hero-word", {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // 2. Cards rise from stacked center and fan out wide (Sheet 01 Frames 2-5)
      gsap.from(".hero-fan-card", {
        y: 90,
        scale: 0.72,
        opacity: 0,
        duration: 0.9,
        stagger: { each: 0.05, from: "center" },
        ease: "back.out(1.25)",
        clearProps: "opacity",
      });

      gsap.from(".hero-bubble", {
        scale: 0,
        opacity: 0,
        duration: 0.55,
        delay: 0.55,
        stagger: 0.12,
        ease: "back.out(1.7)",
      });

      // 3. Scroll-scrubbed collapse (Sheet 01 Frames 6-8: fanned arc snaps inward on scroll)
      if (sectionRef.current && deckWrapRef.current) {
        gsap.to(deckWrapRef.current, {
          scale: 0.86,
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="top" className="w-full">
      {/* Minimal Floating Navigation */}
      <header className="sticky top-0 z-50 w-full bg-[#FAFAFA]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] w-full max-w-[1260px] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="TavoRing"
              className="h-[26px] w-[26px] rounded-[7px] object-cover"
            />
            <span className="text-[15px] font-bold tracking-[-0.02em] text-[#111113]">
              TavoRing
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[12px] font-medium text-[#52525B] md:flex">
            <a href="#rings-cascade" className="transition-colors hover:text-[#111113]">
              Get Started
            </a>
            <a
              href="#showcase"
              className="inline-flex items-center gap-1.5 font-semibold text-[#111113]"
            >
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#111113] text-[8px] text-[#D7FF66]">
                ✦
              </span>
              7 Rings
            </a>
            <a href="#morph-stage" className="transition-colors hover:text-[#111113]">
              Workflows
            </a>
            <a href="#gallery" className="transition-colors hover:text-[#111113]">
              Gallery
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#111113]">
              Pricing
            </a>
            <a href="#download" className="transition-colors hover:text-[#111113]">
              Download
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#gallery"
              title="Shortcuts"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#52525B] transition-colors hover:border-[#111113] hover:text-[#111113]"
            >
              <Command className="h-3.5 w-3.5" />
            </a>
            <a
              href={WINDOWS_INSTALLER_URL}
              title="Download TavoRing for Windows"
              className="flex h-8 items-center gap-1.5 rounded-full bg-[#111113] px-3.5 text-[11px] font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <Download className="h-3 w-3 text-[#D7FF66]" />
              <span>Get App</span>
            </a>
          </div>
        </div>
      </header>

      {/* ACT 1 — WORD-BY-WORD HERO + WIDE ARC FANNED DECK WITH REAL LIGHT TAVORING */}
      <section
        ref={sectionRef}
        className="relative mx-auto flex min-h-[780px] w-full max-w-[1220px] flex-col items-center justify-center px-6 pb-20 pt-14 text-center md:pt-20"
      >
        <h1 className="max-w-[820px] text-[44px] font-semibold leading-[1.06] tracking-[-0.045em] text-[#111113] sm:text-[64px] md:text-[74px]">
          <span className="block">
            {HERO_LINE_1.map((w, i) => (
              <span key={i} className="hero-word mr-[0.22em] inline-block last:mr-0">
                {w}
              </span>
            ))}
          </span>
          <span className="block">
            {HERO_LINE_2.map((w, i) => (
              <span key={i} className="hero-word mr-[0.22em] inline-block last:mr-0">
                {w}
              </span>
            ))}
          </span>
        </h1>

        {/* Wide Curved Arc Fanned Deck with Infinite Auto-Shuffle */}
        <div
          ref={deckWrapRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setHoveredIdx(null);
          }}
          className="relative mt-14 flex h-[280px] w-full max-w-[960px] items-center justify-center sm:h-[310px]"
        >
          {/* Floating tilted speech bubbles popping in above arc */}
          <div className="hero-bubble speech-bubble pill-shadow pointer-events-none absolute left-[18%] -top-3 z-40 hidden -rotate-6 rounded-full bg-[#2563EB] px-3.5 py-1 text-[11px] font-semibold text-white md:block">
            @ctrl+alt
          </div>
          <div className="hero-bubble speech-bubble pill-shadow pointer-events-none absolute right-[18%] -top-1 z-40 hidden rotate-6 rounded-full bg-[#16A34A] px-3.5 py-1 text-[11px] font-semibold text-white md:block">
            @win+alt
          </div>

          {DECK_CARDS.map((card, i) => {
            const Icon = card.icon;
            const n = DECK_CARDS.length;
            let offset = (i - activeIdx) % n;
            if (offset > Math.floor(n / 2)) offset -= n;
            if (offset < -Math.floor(n / 2)) offset += n;

            const isFront = offset === 0;
            const isHover = i === hoveredIdx;
            const absOff = Math.abs(offset);
            const baseX = offset * 88;
            const arcY = absOff * absOff * 5.2;
            const baseRot = offset * 4.5;
            const liftY = isFront ? -14 : isHover ? arcY - 20 : arcY;
            // Tuck outer wrapping cards behind the deck so shuffle rotates cleanly
            const zIndex = isFront ? 35 : isHover ? 30 : absOff === 3 ? 6 : 22 - absOff * 4;

            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIdx(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveIdx(i);
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  background: card.bg,
                  color: card.textColor,
                  zIndex,
                  transform: `translateX(${baseX}px) translateY(${liftY}px) rotate(${
                    isFront ? 0 : baseRot
                  }deg) scale(${isFront ? 1.1 : isHover ? 1.04 : 0.94})`,
                }}
                className="hero-fan-card card-shadow group absolute flex h-[210px] w-[210px] cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/40 p-4 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[232px] sm:w-[232px]"
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity transition-opacity duration-300 group-hover:opacity-75"
                  />
                )}

                {/* When Quick Tools / Front card is active, render the REAL Light White-Petal TavoRing! */}
                {isFront ? (
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
                    <TavoRing2D
                      preset={card.id}
                      size={186}
                      interactive
                    />
                  </div>
                ) : (
                  <>
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/20 backdrop-blur-sm">
                        <Icon className="h-3.5 w-3.5" style={{ color: card.accent }} />
                      </span>
                      <span className="rounded-full bg-black/20 px-2 py-0.5 font-mono text-[9px] font-medium text-white backdrop-blur-sm">
                        {card.tag}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <div className="font-mono text-[10px] opacity-75">RING {card.num}</div>
                      <div className="text-[18px] font-bold leading-tight tracking-[-0.02em]">
                        {card.title}
                      </div>
                      <div className="mt-0.5 text-[11px] opacity-85">{card.subtitle}</div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Subtitle + Pill CTAs (Sheet 01 Frames 4-6) */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="max-w-[440px] text-[13px] leading-[1.6] text-[#71717A]">
            Click any card in the arc to preview its live{" "}
            <strong className="font-semibold text-[#111113]">{activeCard.title}</strong>{" "}
            ({activeCard.tag}).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={WINDOWS_INSTALLER_URL}
              className="flex h-[38px] items-center rounded-full bg-[#111113] px-5 text-[12px] font-semibold text-white transition-transform hover:scale-[1.04]"
            >
              Windows (.exe)
            </a>
            <a
              href={MAC_ARM64_INSTALLER_URL}
              className="flex h-[38px] items-center rounded-full border border-[#111113] bg-white px-5 text-[12px] font-semibold text-[#111113] transition-transform hover:scale-[1.04]"
            >
              macOS (.dmg)
            </a>
            <a
              href="#rings-cascade"
              className="inline-flex h-[38px] items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-4 text-[12px] font-medium text-[#52525B] transition-colors hover:border-[#111113] hover:text-[#111113]"
            >
              <span>Watch the scroll story</span>
              <ArrowDown className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
