"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ParticlesReverseMagnet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const NUM = 500;
    const GRAVITY = 0.25;
    const FRICTION = 0.995;
    const BOUNCE = 0.5;
    const MOUSE_REPEL = 5500;
    const REPEL_RADIUS = 500;
    const MAX_SPEED = 25;
    const REPULSION_FORCE = 0.3;
    const SEPARATION_FORCE = 0.05; // gaya lembut menjaga jarak antar partikel

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      mass: number;
    }[] = [];

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    // Buat partikel tanpa tumpuk saat spawn
    for (let i = 0; i < NUM; i++) {
      const r = Math.random() * 3 + 2;
      let x = rand(r, width - r);
      let y = rand(r, height - r);
      let overlapping = true;

      while (overlapping) {
        overlapping = false;
        for (const p of particles) {
          const dx = p.x - x;
          const dy = p.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < p.r + r) {
            x = rand(r, width - r);
            y = rand(r, height - r);
            overlapping = true;
            break;
          }
        }
      }

      particles.push({
        x,
        y,
        vx: rand(-1, 1),
        vy: rand(-1, 1),
        r,
        mass: r * 0.8,
      });
    }

    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener("resize", resize);

    const setMouse = (x: number, y: number, active = true) => {
      mouse.x = x;
      mouse.y = y;
      mouse.active = active;
    };

    window.addEventListener("mousemove", e => setMouse(e.clientX, e.clientY));
    window.addEventListener("mouseleave", () => setMouse(-9999, -9999, false));

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vy += GRAVITY * (p.mass * 0.15);

        // Gaya mouse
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

        // Interaksi antar partikel
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p.x;
          const dy = p2.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = p.r + p2.r;

          if (dist < minDist && dist > 0) {
            const nx = dx / dist;
            const ny = dy / dist;

            // Pisahkan posisi agar tidak tumpuk
            const overlap = (minDist - dist) * 0.5;
            p.x -= nx * overlap;
            p.y -= ny * overlap;
            p2.x += nx * overlap;
            p2.y += ny * overlap;

            // Tambah gaya tolak lembut
            p.vx -= nx * SEPARATION_FORCE;
            p.vy -= ny * SEPARATION_FORCE;
            p2.vx += nx * SEPARATION_FORCE;
            p2.vy += ny * SEPARATION_FORCE;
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

        // Pantulan dinding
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

    if (inView) draw();
    else cancelAnimationFrame(animationId);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="bg-gray-800 absolute top-0 left-0 w-screen h-screen z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  );
}
