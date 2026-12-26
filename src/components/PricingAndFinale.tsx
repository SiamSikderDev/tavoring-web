"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, Command, ShieldCheck } from "lucide-react";
import { PhysicsIconPit } from "./PhysicsIconPit";
import {
  GITHUB_APP_REPO,
  MAC_ARM64_INSTALLER_URL,
  MAC_X64_INSTALLER_URL,
  RELEASES_LATEST_URL,
  WINDOWS_INSTALLER_URL,
} from "@/lib/downloads";

gsap.registerPlugin(ScrollTrigger);

export default function PricingAndFinale() {
  const pricingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Sheet 04 Frames 4-8: Pricing cards fan out from behind the center card on scroll!
      if (pricingRef.current) {
        gsap.fromTo(
          ".price-card-left",
          { x: 110, rotate: 0, opacity: 0.4 },
          {
            x: 0,
            rotate: -3,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pricingRef.current,
              start: "top 80%",
              end: "center 55%",
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          ".price-card-right",
          { x: -110, rotate: 0, opacity: 0.4 },
          {
            x: 0,
            rotate: 3,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pricingRef.current,
              start: "top 80%",
              end: "center 55%",
              scrub: 0.6,
            },
          }
        );
      }
    }, pricingRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      {/* ================================================================= */}
      {/* ACT 10A — SCROLL-FANNED 3-CARD PRICING TRIO (Sheet 04 Frames 4-8) */}
      {/* ================================================================= */}
      <section
        ref={pricingRef}
        id="pricing"
        className="mx-auto w-full max-w-[1220px] px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="reveal-up lg:col-span-5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#111113]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <h2 className="mt-4 text-[36px] font-semibold tracking-[-0.04em] text-[#111113] sm:text-[42px]">
              Membership
            </h2>
            <p className="mt-3 max-w-[340px] text-[14px] leading-[1.65] text-[#71717A]">
              Start free with core local file rings. Unlock unlimited ISNet AI
              cutouts, 4K web downloads, and custom accent themes with a single
              license.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:col-span-7 lg:flex-nowrap lg:gap-0">
            <div className="price-card-left card-shadow-soft flex h-[220px] w-[200px] flex-col justify-between rounded-[22px] border border-[#ECECEF] bg-white p-6 transition-shadow hover:shadow-xl lg:-mr-3">
              <div>
                <div className="text-[13px] font-medium text-[#71717A]">Starter</div>
                <div className="mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-[#111113]">
                  <span className="align-top text-[18px] font-semibold">$</span>0
                  <span className="text-[14px] font-medium text-[#A1A1AA]">.00</span>
                </div>
              </div>
              <div className="text-[11px] text-[#A1A1AA]">
                Free forever · Core file rings
              </div>
            </div>

            <div className="card-shadow relative z-10 flex h-[240px] w-[216px] flex-col justify-between rounded-[22px] bg-[#F97316] p-6 text-white transition-transform duration-300 hover:-translate-y-2 lg:-translate-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-white/90">Pro</span>
                <span className="rotate-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#111113]">
                  Popular
                </span>
              </div>
              <div className="text-[44px] font-bold leading-none tracking-[-0.04em]">
                <span className="align-top text-[20px] font-semibold">$</span>12
                <span className="text-[15px] font-medium text-white/80">.99</span>
              </div>
              <div className="text-[11px] text-white/85">
                All 7 rings · ISNet AI · 4K DL
              </div>
            </div>

            <div className="price-card-right card-shadow-soft flex h-[220px] w-[200px] flex-col justify-between rounded-[22px] border border-[#ECECEF] bg-white p-6 transition-shadow hover:shadow-xl lg:-ml-3">
              <div>
                <div className="text-[13px] font-medium text-[#71717A]">Lifetime</div>
                <div className="mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-[#111113]">
                  <span className="align-top text-[18px] font-semibold">$</span>29
                  <span className="text-[14px] font-medium text-[#A1A1AA]">.00</span>
                </div>
              </div>
              <div className="text-[11px] text-[#A1A1AA]">
                One-time · Windows &amp; macOS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 10B — ELECTRIC LIME MARQUEE + MATTER.JS GRAVITY PHYSICS!      */}
      {/* (Sheet 04 Frames 9-15: icons genuinely fall, bounce & collide!)   */}
      {/* ================================================================= */}
      <section className="mx-auto w-full max-w-[1220px] px-6 pb-8 md:px-10">
        <div className="reveal-up relative h-[310px] w-full overflow-hidden rounded-[28px] bg-[#E3FF66] sm:h-[340px]">
          {/* Huge horizontal marquee with inline mini cards */}
          <div className="relative z-10 pt-8">
            <div className="animate-marquee items-center gap-6 text-[36px] font-semibold tracking-[-0.03em] text-[#111113] sm:text-[48px]">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-6 pr-6">
                  <span>Zero cloud uploads</span>
                  <img
                    src="/blossom.jpg"
                    alt=""
                    className="h-11 w-9 rounded-[8px] object-cover shadow-sm"
                  />
                  <span>Instant 7-Ring Control</span>
                  <img
                    src="/logo.png"
                    alt=""
                    className="h-11 w-11 rounded-[10px] object-cover shadow-sm"
                  />
                  <span>4K Web Downloader</span>
                  <img
                    src="/wallpaper.jpg"
                    alt=""
                    className="h-11 w-9 rounded-[8px] object-cover shadow-sm"
                  />
                  <span>Built for speed</span>
                  <span className="inline-flex h-10 items-center rounded-[10px] bg-[#111113] px-3 font-mono text-[14px] font-bold text-[#D7FF66]">
                    Ctrl + Alt
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* REAL MATTER.JS GRAVITY PHYSICS PIT (Icons fall from top, bounce & scatter!) */}
          <div className="absolute inset-0 z-20">
            <PhysicsIconPit count={11} ballSize={54} className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ACT 11 — DUAL RICH EDITORIAL CTA CARDS + FOOTER (Sheet 04 16-20)  */}
      {/* ================================================================= */}
      <section
        id="download"
        className="mx-auto w-full max-w-[1220px] px-6 py-8 pb-24 md:px-10"
      >
        <div className="reveal-up grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="card-shadow relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#B91C4A] p-8 text-white sm:p-10">
            <img
              src="/wallpaper.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply"
            />
            <div className="relative z-10">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                <Download className="h-4 w-4 text-white" />
              </span>
              <h3 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-[-0.03em]">
                Download
                <br />
                for Windows
              </h3>
              <p className="mt-2 max-w-[320px] text-[13px] leading-[1.6] text-white/85">
                Native Tauri desktop binary. Includes the Dynamic Notch (Music
                Player &amp; File Search), offline ISNet ONNX cutouts, FFmpeg,
                and instant Alt + Right-Click 4K capture.
              </p>
              <a
                href={WINDOWS_INSTALLER_URL}
                className="mt-6 inline-flex h-[40px] items-center rounded-full bg-white px-6 text-[13px] font-semibold text-[#111113] transition-transform hover:scale-105"
              >
                Get Windows (.exe)
              </a>
            </div>
          </div>

          <div className="card-shadow-soft relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] border border-[#ECECEF] bg-white p-8 text-[#111113] sm:p-10">
            <img
              src="/blossom-cutout.png"
              alt=""
              className="pointer-events-none absolute -right-8 -top-8 h-[260px] w-auto object-contain opacity-90"
            />
            <div className="relative z-10">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F5] text-[#111113]">
                <Command className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-[-0.03em]">
                Download
                <br />
                for macOS
              </h3>
              <p className="mt-2 max-w-[320px] text-[13px] leading-[1.6] text-[#71717A]">
                Native macOS builds for Apple Silicon (M1–M4) &amp; Intel Macs.
                Runs 100% locally with the Dynamic Notch and all 7 radial rings.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={MAC_ARM64_INSTALLER_URL}
                  className="inline-flex h-[40px] items-center rounded-full bg-[#111113] px-5 text-[13px] font-semibold text-white transition-transform hover:scale-105"
                >
                  Apple Silicon (.dmg)
                </a>
                <a
                  href={MAC_X64_INSTALLER_URL}
                  className="inline-flex h-[40px] items-center rounded-full border border-[#E4E4E7] bg-white px-5 text-[13px] font-semibold text-[#111113] transition-colors hover:border-[#111113]"
                >
                  Intel Mac (.dmg)
                </a>
                <a
                  href={RELEASES_LATEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[40px] items-center px-2 text-[12px] font-medium text-[#71717A] underline underline-offset-4 hover:text-[#111113]"
                >
                  All releases
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-[#ECECEF] bg-white">
        <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 gap-10 px-6 py-14 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="TavoRing"
                className="h-6 w-6 rounded-[6px] object-cover"
              />
              <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#111113]">
                One ring, every file.
              </span>
            </div>
            <p className="mt-2 max-w-[300px] text-[12px] leading-[1.6] text-[#71717A]">
              TavoRing brings instant radial speed to images, videos, audio, PDFs,
              and web downloads — completely offline.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-[12px] text-[#52525B] md:col-span-2">
            <span className="font-semibold text-[#111113]">Get Started</span>
            <a href="#rings-cascade" className="hover:text-[#111113]">
              7 Rings Overview
            </a>
            <a href="#pricing" className="hover:text-[#111113]">
              Pricing
            </a>
            <a href="#download" className="hover:text-[#111113]">
              Download
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-[12px] text-[#52525B] md:col-span-2">
            <span className="font-semibold text-[#111113]">Workflows</span>
            <a href="#showcase" className="hover:text-[#111113]">
              ISNet AI Cutouts
            </a>
            <a href="#morph-stage" className="hover:text-[#111113]">
              3-Stage Ring Morph
            </a>
            <a href="#gallery" className="hover:text-[#111113]">
              4K Web Downloader
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-[12px] text-[#52525B] md:col-span-3">
            <span className="font-semibold text-[#111113]">Open Source</span>
            <a
              href={GITHUB_APP_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111113]"
            >
              GitHub · SiamSikderDev/tavoring-app
            </a>
            <span>100% Local · Zero Telemetry</span>
            <span className="text-[#A1A1AA]">© 2026 TavoRing</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
