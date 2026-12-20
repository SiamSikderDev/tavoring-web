"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import {
  Clipboard,
  Crop,
  Download,
  FileText,
  Film,
  FolderArchive,
  Image as ImageIcon,
  Layers,
  Music,
  Pipette,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Wand2,
} from "lucide-react";

const ICON_MAP = [
  ImageIcon,
  Film,
  Music,
  FileText,
  FolderArchive,
  Download,
  Pipette,
  Scissors,
  Crop,
  Layers,
  Wand2,
  Sparkles,
  Clipboard,
  SlidersHorizontal,
];

interface PhysicsIconPitProps {
  count?: number;
  ballSize?: number;
  className?: string;
}

interface BallPos {
  x: number;
  y: number;
  angle: number;
}

export function PhysicsIconPit({
  count = 8,
  ballSize = 52,
  className = "h-[200px] w-full",
}: PhysicsIconPitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [positions, setPositions] = useState<BallPos[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      x: 40 + i * (ballSize + 8),
      y: -ballSize - i * 24,
      angle: 0,
    }))
  );

  // Trigger gravity drop when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!triggered) return;
    const el = containerRef.current;
    if (!el) return;

    const width = el.clientWidth || 360;
    const height = el.clientHeight || 200;
    const radius = ballSize / 2;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.25, scale: 0.001 },
    });

    const wallThick = 40;
    const floor = Matter.Bodies.rectangle(width / 2, height + wallThick / 2 - 4, width + 80, wallThick, {
      isStatic: true,
      restitution: 0.45,
    });
    const leftWall = Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height * 3, {
      isStatic: true,
    });
    const rightWall = Matter.Bodies.rectangle(width + wallThick / 2, height / 2, wallThick, height * 3, {
      isStatic: true,
    });

    const balls = Array.from({ length: count }, (_, i) => {
      const spreadX = Math.max(
        radius + 8,
        Math.min(width - radius - 8, (width / (count + 1)) * (i + 1) + ((i % 3) - 1) * 18)
      );
      const startY = -radius - 16 - (i % 4) * (ballSize + 14) - Math.floor(i / 4) * 55;
      return Matter.Bodies.circle(spreadX, startY, radius, {
        restitution: 0.48,
        friction: 0.15,
        frictionAir: 0.012,
        density: 0.002,
      });
    });

    Matter.Composite.add(engine.world, [floor, leftWall, rightWall, ...balls]);

    // Click / hover impulse so user can playfully bounce the icons!
    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const b of balls) {
        const dx = b.position.x - mx;
        const dy = b.position.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < radius * 1.65 && dist > 1) {
          Matter.Body.applyForce(b, b.position, {
            x: (dx / dist) * 0.0045,
            y: (dy / dist) * 0.0045 - 0.002,
          });
        }
      }
    };

    el.addEventListener("pointermove", handlePointerMove);

    let rafId = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(24, now - last);
      last = now;
      Matter.Engine.update(engine, dt);
      setPositions(
        balls.map((b) => ({
          x: b.position.x,
          y: b.position.y,
          angle: b.angle,
        }))
      );
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", handlePointerMove);
      Matter.Engine.clear(engine);
    };
  }, [triggered, count, ballSize]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none ${className}`}
    >
      {positions.map((p, idx) => {
        const Icon = ICON_MAP[idx % ICON_MAP.length];
        return (
          <div
            key={idx}
            style={{
              width: ballSize,
              height: ballSize,
              transform: `translate3d(${p.x - ballSize / 2}px, ${p.y - ballSize / 2}px, 0) rotate(${p.angle}rad)`,
            }}
            className="pill-shadow pointer-events-none absolute left-0 top-0 flex items-center justify-center rounded-full border border-[#ECECEF] bg-white text-[#111214] will-change-transform"
          >
            <Icon className="h-[44%] w-[44%] stroke-[1.8]" />
          </div>
        );
      })}
    </div>
  );
}
