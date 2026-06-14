"use client";

import React, { useEffect, useRef } from "react";

const PARTICLE_COUNT = 72;

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasEl = canvas;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;
    const ctxEl = ctx;

    let width = (canvasEl.width = window.innerWidth);
    let height = (canvasEl.height = window.innerHeight);

    const dpi = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpi);
    canvas.height = Math.floor(height * dpi);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctxEl.scale(dpi, dpi);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      life?: number; // optional for bursts
    };

    const particles: Particle[] = [];
    let frame = 0;

    function rand(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: rand(0, width),
          y: rand(0, height),
          vx: rand(-0.6, 0.6),
          vy: rand(-0.6, 0.6),
          r: rand(1.2, 5.2),
          alpha: rand(0.12, 0.95),
        });
      }
    }

    function spawnBurst(x: number, y: number, count = 24) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: rand(1.6, 5.6),
          alpha: 1,
          life: 60 + Math.floor(Math.random() * 30),
        });
      }
      // trim older particles if we grew too large
      while (particles.length > PARTICLE_COUNT * 3) particles.shift();
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpi = Math.max(1, window.devicePixelRatio || 1);
      canvasEl.width = Math.floor(width * dpi);
      canvasEl.height = Math.floor(height * dpi);
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      ctxEl.scale(dpi, dpi);
    }

    // track pointer for subtle parallax/repel; also support pointer-based bursts
    const pointer = { x: -9999, y: -9999 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove);
    // click / touch -> burst
    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY, 26);
    };
    window.addEventListener('pointerdown', onPointerDown);

    function draw() {
      ctxEl.clearRect(0, 0, width, height);

      // read CSS variable color for particles
      const css = getComputedStyle(document.documentElement);
      const gold = css.getPropertyValue("--gold") || "#ffd700";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // subtle pointer attraction/repulsion
        const dxm = p.x - pointer.x;
        const dym = p.y - pointer.y;
        const mdist = Math.sqrt(dxm * dxm + dym * dym) || 1;
        if (mdist < 140) {
          // repel with distance falloff
          const force = (140 - mdist) / 140 * 0.9;
          p.vx += (dxm / mdist) * force;
          p.vy += (dym / mdist) * force;
        } else {
          // gentle drift towards center to keep density
          p.vx += (width / 2 - p.x) * 0.00003;
          p.vy += (height / 2 - p.y) * 0.00003;
        }

        // clamp and slow velocities
        p.vx *= 0.992;
        p.vy *= 0.992;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // glow + gradient fill
        ctxEl.save();
        ctxEl.beginPath();
        const g = ctxEl.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        const base = hexToRgba(gold.trim() || "#ffd700", Math.min(1, p.alpha));
        g.addColorStop(0, base);
        g.addColorStop(0.4, hexToRgba(gold.trim() || "#ffd700", Math.min(0.6, p.alpha * 0.7)));
        g.addColorStop(1, hexToRgba('#ffffff', 0));
        ctxEl.fillStyle = g;
        ctxEl.shadowBlur = Math.min(40, p.r * 6);
        ctxEl.shadowColor = base;
        ctxEl.globalCompositeOperation = 'lighter';
        ctxEl.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctxEl.fill();
        ctxEl.restore();
      }

      // draw connecting lines for nearby particles on alternating frames
      if (frame % 2 === 0) {
        for (let i = 0; i < particles.length; i += 2) {
          for (let j = i + 2; j < particles.length; j += 2) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
              const alpha = 0.12 * (1 - dist / 100) * ((a.alpha + b.alpha) / 2);
              ctxEl.strokeStyle = hexToRgba(gold.trim() || "#ffd700", alpha);
              ctxEl.lineWidth = 1;
              ctxEl.beginPath();
              ctxEl.moveTo(a.x, a.y);
              ctxEl.lineTo(b.x, b.y);
              ctxEl.stroke();
            }
          }
        }
      }

      // age and remove burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.life !== undefined) {
          p.life!--;
          p.alpha = Math.max(0, p.life / 90);
          if (p.life <= 0) particles.splice(i, 1);
        }
      }
    }

    function loop() {
      draw();
      frame += 1;
      rafRef.current = requestAnimationFrame(loop);
    }

    function hexToRgba(hex: string, alpha = 1) {
      const h = hex.replace('#', '');
      const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;
      return `rgba(${r},${g},${b},${alpha})`;
    }

    initParticles();
    loop();

    window.addEventListener('resize', resize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        mixBlendMode: 'normal',
      }}
    />
  );
}
