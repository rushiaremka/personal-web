"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

export default function ParticlesReverseMagnet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ref = useRef(null);

  const inView = useInView(ref, { amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      mass: number;
      hue: number;
    }[] = [];

    const NUM = 50;
    const GRAVITY = 0.25;
    const FRICTION = 0.995;
    const BOUNCE = 0.5;
    const MOUSE_REPEL = 5500;
    const REPEL_RADIUS = 500;
    const MAX_SPEED = 25;

    const mouse = { x: -9999, y: -9999, active: false };

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    for (let i = 0; i < NUM; i++) {
      const r = Math.random() * 3 + 2;
      particles.push({
        x: rand(r, width - r),
        y: rand(r, height - r),
        vx: rand(-1, 1),
        vy: rand(-1, 1),
        r,
        mass: r * 0.8,
        hue: Math.floor(rand(180, 320)),
      });
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener("resize", resize);

    function setMouse(x: number, y: number, active = true) {
      mouse.x = x;
      mouse.y = y;
      mouse.active = active;
    }

    const handleMouseMove = (e: MouseEvent) =>
      setMouse(e.clientX, e.clientY, true);
    const handleMouseLeave = () => setMouse(-9999, -9999, false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Gravitasi
        p.vy += GRAVITY * (p.mass * 0.15);

        // Gaya menjauh dari mouse
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq) || 1;

          if (dist < REPEL_RADIUS) {
            const force = (MOUSE_REPEL / Math.max(distSq, 20)) / p.mass;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Gesekan & batas kecepatan
        p.vx *= FRICTION;
        p.vy *= FRICTION;

        const speed = Math.sqrt(p.vx ** 2 + p.vy ** 2);
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED;
          p.vy = (p.vy / speed) * MAX_SPEED;
        }

        // Update posisi
        p.x += p.vx;
        p.y += p.vy;

        // Pantulan dari dinding
        if (p.x - p.r < 0) {
          p.x = p.r;
          p.vx = -p.vx * BOUNCE;
        }
        if (p.x + p.r > width) {
          p.x = width - p.r;
          p.vx = -p.vx * BOUNCE;
        }
        if (p.y + p.r > height) {
          p.y = height - p.r;
          p.vy = -p.vy * BOUNCE;
        }
        if (p.y - p.r < 0) {
          p.y = p.r;
          p.vy = -p.vy * BOUNCE;
        }

        // Gambar partikel
        ctx.beginPath();
        ctx.fillStyle = "#ffffff";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    // kontrol animasi berdasarkan inView
    if (inView) {
      draw();
      console.log("🎬 Canvas aktif");
    } 
    else {
      cancelAnimationFrame(animationId);
      console.log("⏸ Canvas pause");
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="bg-gray-800 absolute top-0 left-0 w-screen h-screen z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full"></canvas>
    </motion.div>
  );
}
