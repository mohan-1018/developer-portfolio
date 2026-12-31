"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive dual-channel oscilloscope canvas.
 * Smoothly reacts to cursor X/Y to shift signal frequency & amplitude
 * like a live bench oscilloscope probing an embedded sensor rig.
 */
export default function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let phase = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const drawWave = (
      color: string,
      freq: number,
      amp: number,
      speed: number,
      yOffset: number,
      lineWidth: number,
      harmonic: number
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      for (let x = 0; x <= width; x += 3) {
        const nx = x / Math.max(1, width);
        const envelope = Math.sin(nx * Math.PI);
        const y =
          yOffset +
          Math.sin(nx * Math.PI * freq + phase * speed) * amp * envelope +
          Math.sin(nx * Math.PI * harmonic - phase * speed * 0.65) * (amp * 0.28) * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const render = () => {
      const isLight = document.documentElement.classList.contains("light");
      ctx.clearRect(0, 0, width, height);

      const targetFreq = pointer.active ? 5 + pointer.x * 8 : 6.5;
      const targetAmp = pointer.active ? 18 + (1 - Math.abs(pointer.y - 0.5) * 2) * 28 : 26;
      const midY = height * 0.56;

      // Subtle glowing center rail
      ctx.beginPath();
      ctx.strokeStyle = isLight ? "rgba(2, 132, 199, 0.1)" : "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1;
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // CH1: Cyan sensor waveform
      drawWave(
        isLight ? "rgba(2, 132, 199, 0.32)" : "rgba(56, 189, 248, 0.35)",
        targetFreq,
        targetAmp,
        1.2,
        midY,
        1.8,
        targetFreq * 2.1
      );

      // CH2: Emerald ML harmonic wave
      drawWave(
        isLight ? "rgba(5, 150, 105, 0.24)" : "rgba(16, 185, 129, 0.26)",
        targetFreq * 0.72,
        targetAmp * 0.78,
        -0.85,
        midY + 14,
        1.4,
        targetFreq * 1.45
      );

      // CH3: Indigo carrier wave
      drawWave(
        isLight ? "rgba(79, 70, 229, 0.16)" : "rgba(129, 140, 248, 0.2)",
        targetFreq * 1.4,
        targetAmp * 0.45,
        1.85,
        midY - 12,
        1.1,
        targetFreq * 2.6
      );

      phase += 0.028;
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-0 opacity-90"
    />
  );
}
