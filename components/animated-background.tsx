"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0.72, y: 0.5, targetX: 0.72, targetY: 0.5 };
    let width = 0;
    let height = 0;
    let ratio = 1;
    let elapsed = 0;
    let frame = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const draw = () => {
      const dark = isDark();
      const background = dark ? "#202422" : "#f3f2ee";
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const t = elapsed;

      context.save();
      context.filter = `blur(${Math.max(28, Math.min(width, height) * 0.065)}px)`;
      const wash = context.createRadialGradient(
        px + Math.sin(t * 0.16) * width * 0.035,
        py + Math.cos(t * 0.13) * height * 0.04,
        0,
        width * 0.72,
        height * 0.48,
        Math.max(width, height) * 0.7
      );
      if (dark) {
        wash.addColorStop(0, "rgba(117, 139, 131, .13)");
        wash.addColorStop(0.48, "rgba(135, 145, 137, .055)");
        wash.addColorStop(1, "rgba(32, 36, 34, 0)");
      } else {
        wash.addColorStop(0, "rgba(164, 184, 181, .28)");
        wash.addColorStop(0.45, "rgba(190, 197, 187, .13)");
        wash.addColorStop(1, "rgba(243, 242, 238, 0)");
      }
      context.fillStyle = wash;
      context.fillRect(0, 0, width, height);
      context.restore();

      context.save();
      context.lineWidth = 0.8;
      context.strokeStyle = dark ? "rgba(215, 222, 214, .105)" : "rgba(89, 111, 106, .13)";
      const span = Math.min(width * 0.86, 1180);
      const left = Math.max(width * 0.1, width - span);
      const centerY = height * 0.51 + (pointer.y - 0.5) * 18;
      const lines = Math.max(15, Math.min(34, Math.floor(height / 25)));

      for (let line = 0; line < lines; line += 1) {
        const offset = (line - lines / 2) * 11;
        context.beginPath();
        for (let step = 0; step <= 90; step += 1) {
          const u = step / 90;
          const x = left + u * span;
          const envelope = Math.sin(Math.PI * u);
          const waveA = Math.sin(u * 7.4 + t * 0.16 + line * 0.055) * (22 + Math.abs(offset) * 0.1);
          const waveB = Math.sin(u * 3.2 - t * 0.12 + line * 0.075) * 15;
          const y = centerY + offset + (waveA + waveB) * envelope;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
      context.restore();

      const forms = [
        { x: width * 0.78, y: height * 0.31, radius: Math.min(width, height) * 0.19, alpha: dark ? 0.045 : 0.095, phase: 0 },
        { x: width * 0.91, y: height * 0.73, radius: Math.min(width, height) * 0.12, alpha: dark ? 0.035 : 0.07, phase: 2.2 }
      ];
      for (const form of forms) {
        const x = form.x + Math.sin(t * 0.12 + form.phase) * 24 + (pointer.x - 0.5) * 28;
        const y = form.y + Math.cos(t * 0.14 + form.phase) * 18 + (pointer.y - 0.5) * 20;
        const gradient = context.createRadialGradient(x - form.radius * 0.2, y - form.radius * 0.2, 0, x, y, form.radius);
        gradient.addColorStop(0, dark ? `rgba(191, 203, 193, ${form.alpha})` : `rgba(154, 177, 171, ${form.alpha})`);
        gradient.addColorStop(0.72, dark ? "rgba(165, 181, 170, .012)" : "rgba(165, 185, 176, .022)");
        gradient.addColorStop(1, "rgba(165, 185, 176, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, form.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const animate = () => {
      elapsed += 0.008;
      pointer.x += (pointer.targetX - pointer.x) * 0.025;
      pointer.y += (pointer.targetY - pointer.y) * 0.025;
      draw();
      frame = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / Math.max(1, width);
      pointer.targetY = event.clientY / Math.max(1, height);
      if (reducedMotion.matches) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        draw();
      }
    };

    const onMotionChange = () => {
      window.cancelAnimationFrame(frame);
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate);
      else draw();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reducedMotion.addEventListener("change", onMotionChange);
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
