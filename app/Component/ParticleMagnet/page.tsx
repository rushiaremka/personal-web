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
    
    // --- PERUBAHAN 1: Definisikan dimensi referensi untuk scaling ---
    const REFERENCE_DIAGONAL = Math.sqrt(1920 * 1920 + 1080 * 1080);
    let scaleFactor = Math.sqrt(width * width + height * height) / REFERENCE_DIAGONAL;


    const NUM = window.innerWidth < 768 ? 800 : 1500;
    const GRAVITY = 0.25;
    const FRICTION = 0.995;
    const BOUNCE = 0.3;
    const MOUSE_REPEL = 6000;
    const REPEL_RADIUS = 250;
    const REPEL_RADIUS_SQ = REPEL_RADIUS * REPEL_RADIUS;
    const MAX_SPEED = 25;
    const SEPARATION_FORCE = 0.05;

    const CELL_SIZE = 50;
    let gridCols = Math.ceil(width / CELL_SIZE);
    let gridRows = Math.ceil(height / CELL_SIZE);
    let grid: Particle[][] = [];

    // --- PERUBAHAN 2: Tambahkan `baseR` (radius dasar) ke struktur partikel ---
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseR: number; // Radius dasar yang tidak berubah
      r: number;     // Radius yang diskalakan untuk digambar
      mass: number;
    }

    const particles: Particle[] = [];

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    // Inisialisasi partikel
    for (let i = 0; i < NUM; i++) {
      // --- PERUBAHAN 3: Gunakan `baseR` untuk ukuran dan massa awal ---
      const baseR = rand(3, 6); // Ukuran dasar partikel (bisa disesuaikan)
      
      particles.push({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-1, 1),
        vy: rand(-1, 1),
        baseR: baseR,
        r: baseR * scaleFactor, // Hitung radius gambar berdasarkan skala
        mass: baseR * 0.8,      // Massa sebaiknya didasarkan pada ukuran dasar
      });
    }

    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvas) {
        canvas.width = width;
        canvas.height = height;
      }

      // --- PERUBAHAN 4: Update scaleFactor dan radius semua partikel saat resize ---
      scaleFactor = Math.sqrt(width * width + height * height) / REFERENCE_DIAGONAL;
      
      for (const p of particles) {
        p.r = p.baseR * scaleFactor; // Kalkulasi ulang radius gambar
      }

      // Update grid dimensions
      gridCols = Math.ceil(width / CELL_SIZE);
      gridRows = Math.ceil(height / CELL_SIZE);
    }

    window.addEventListener("resize", resize);

    const setMouse = (x: number, y: number, active = true) => {
      mouse.x = x;
      mouse.y = y;
      mouse.active = active;
    };

    window.addEventListener("mousemove", (e) => setMouse(e.clientX, e.clientY));
    window.addEventListener("mouseleave", () => setMouse(-9999, -9999, false));

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      grid = Array.from({ length: gridCols * gridRows }, () => []);
      for (const p of particles) {
        // Logika `p.r` yang sudah diskalakan akan digunakan secara otomatis di sini
        const cellX = Math.floor(p.x / CELL_SIZE);
        const cellY = Math.floor(p.y / CELL_SIZE);
        const cellIndex = cellY * gridCols + cellX;
        if (cellIndex >= 0 && cellIndex < grid.length) {
          grid[cellIndex].push(p);
        }
      }

      for (const p of particles) {
        // Semua logika fisika selanjutnya (tabrakan, pantulan)
        // secara otomatis akan menggunakan `p.r` yang sudah di-update,
        // sehingga perilakunya tetap konsisten.
        
        // ... (sisa logika draw loop sama seperti sebelumnya) ...
        p.vy += GRAVITY * (p.mass * 0.15);
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < REPEL_RADIUS_SQ) {
            const dist = Math.sqrt(distSq) || 1;
            const force = (MOUSE_REPEL / Math.max(distSq, 20)) / p.mass;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
        const cellX = Math.floor(p.x / CELL_SIZE);
        const cellY = Math.floor(p.y / CELL_SIZE);
        for (let nx = -1; nx <= 1; nx++) {
            for (let ny = -1; ny <= 1; ny++) {
                const checkX = cellX + nx;
                const checkY = cellY + ny;
                if (checkX >= 0 && checkX < gridCols && checkY >= 0 && checkY < gridRows) {
                    const cellIndex = checkY * gridCols + checkX;
                    const neighbors = grid[cellIndex];
                    for (const p2 of neighbors) {
                        if (p === p2) continue;
                        const dx = p2.x - p.x;
                        const dy = p2.y - p.y;
                        const distSq = dx * dx + dy * dy;
                        const minDist = p.r + p2.r;
                        if (distSq < minDist * minDist && distSq > 0) {
                            const dist = Math.sqrt(distSq);
                            const nx_col = dx / dist;
                            const ny_col = dy / dist;
                            const overlap = (minDist - dist) * 0.5;
                            p.x -= nx_col * overlap;
                            p.y -= ny_col * overlap;
                            p2.x += nx_col * overlap;
                            p2.y += ny_col * overlap;
                            p.vx -= nx_col * SEPARATION_FORCE;
                            p.vy -= ny_col * SEPARATION_FORCE;
                            p2.vx += nx_col * SEPARATION_FORCE;
                            p2.vy += ny_col * SEPARATION_FORCE;
                        }
                    }
                }
            }
        }
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        const speed = Math.sqrt(p.vx ** 2 + p.vy ** 2);
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED;
          p.vy = (p.vy / speed) * MAX_SPEED;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < p.r) { p.x = p.r; p.vx *= -BOUNCE; }
        if (p.x > width - p.r) { p.x = width - p.r; p.vx *= -BOUNCE; }
        if (p.y < p.r) { p.y = p.r; p.vy *= -BOUNCE; }
        if (p.y > height - p.r) { p.y = height - p.r; p.vy *= -BOUNCE; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    if (inView) {
      draw();
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [inView]);

  return (
    <motion.div ref={ref} className="bg-gray-800 absolute top-0 left-0 w-screen h-screen z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  );
}