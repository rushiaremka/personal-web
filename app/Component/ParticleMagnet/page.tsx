"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  mass: number;
  angle: number;
  angularVelocity: number;
  magnetRadius: number;
};

export default function ParticlesReverseMagnet() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth ?? 800;
    let height = canvas.parentElement?.clientHeight ?? 600;
    canvas.width = width;
    canvas.height = height;

    const NUM = 100;
    const SIZE = 7;
    const SAFE_DISTANCE = SIZE * 7; // jarak aman antar partikel
    const FRICTION = 0.97;
    const BOUNCE = 0;
    const MAX_SPEED = 6;
    const GRAVITY = 1;
    const REPEL_RADIUS = 400;
    const REPEL_FORCE = 100000;
    const INTER_PARTICLE_RADIUS = 100;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const particles: Particle[] = [];

    // Spawn awal tanpa overlap
    for (let i = 0; i < NUM; i++) {
      let x = rand(SIZE, width - SIZE);
      let y = rand(SIZE, height - SIZE);
      let valid = false;

      while (!valid) {
        valid = true;
        for (const p of particles) {
          const dx = x - p.x;
          const dy = y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < SAFE_DISTANCE) {
            x = rand(SIZE, width - SIZE);
            y = rand(SIZE, height - SIZE);
            valid = false;
            break;
          }
        }
      }

      particles.push({
        x,
        y,
        vx: rand(-1, 1),
        vy: rand(-1, 1),
        size: SIZE,
        mass: SIZE * 0.8,
        angle: rand(0, Math.PI * 2),
        angularVelocity: rand(-0.02, 0.02),
        magnetRadius: INTER_PARTICLE_RADIUS,
      });
    }

    const mouse = { x: -9999, y: -9999, active: false };
    const setMouse = (x: number, y: number, active = true) => {
      mouse.x = x;
      mouse.y = y;
      mouse.active = active;
    };

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      setMouse(e.clientX - rect.left, e.clientY - rect.top, true);
    });
    canvas.addEventListener("mouseleave", () => setMouse(-9999, -9999, false));

    let animationId = 0;

    const draw = () => {
      animationId = requestAnimationFrame(draw);
      if (!inView) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Reverse Magnet antar partikel
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;

          // Reverse magnet lembut
          if (dist < p.magnetRadius) {
            const strength = (p.magnetRadius - dist) / p.magnetRadius;
            const force = strength * 0.3;
            const nx = dx / dist;
            const ny = dy / dist;

            p.vx += nx * force;
            p.vy += ny * force;
            p2.vx -= nx * force;
            p2.vy -= ny * force;
          }

          // Anti-overlap kuat
          if (dist < SAFE_DISTANCE) {
            const overlap = (SAFE_DISTANCE - dist) / 2;
            const nx = dx / dist;
            const ny = dy / dist;

            p.x += nx * overlap;
            p.y += ny * overlap;
            p2.x -= nx * overlap;
            p2.y -= ny * overlap;
          }
        }

        // Mouse repel
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq) || 1;

          if (dist < REPEL_RADIUS) {
            const force = (REPEL_FORCE / Math.max(distSq, 40)) / p.mass;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            p.angularVelocity += (Math.sign(dx) * 0.002 * (REPEL_RADIUS - dist)) / 60;
          }
        }

        // Gravitasi
        p.vy += GRAVITY;

        // Gesekan dan kecepatan maksimal
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED;
          p.vy = (p.vy / speed) * MAX_SPEED;
        }

        // Update posisi
        p.x += p.vx;
        p.y += p.vy;

        // Rotasi
        p.angle += p.angularVelocity;
        p.angularVelocity *= 0.99;

        // Pantulan dinding
        if (p.x - p.size < 0) {
          p.x = p.size;
          p.vx *= -BOUNCE;
        } else if (p.x + p.size > width) {
          p.x = width - p.size;
          p.vx *= -BOUNCE;
        }

        if (p.y - p.size < 0) {
          p.y = p.size;
          p.vy *= -BOUNCE;
        } else if (p.y + p.size > height) {
          p.y = height - p.size;
          p.vy *= -BOUNCE;
        }
      }

      // Gambar partikel
      for (const p of particles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
        ctx.restore();
      }
    };

    animationId = requestAnimationFrame(draw);

    const handleResize = () => {
      width = canvas.parentElement?.clientWidth ?? 800;
      height = canvas.parentElement?.clientHeight ?? 600;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="flex items-center justify-center w-screen h-screen absolute top-0 left-0"
    >
      <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden w-screen h-screen">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </motion.div>
  );
}
