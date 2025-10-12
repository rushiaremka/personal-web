"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import ayaka from "@/assets/images/ayaka.webp";

import { Playfair_Display, Noto_Sans_JP } from "next/font/google";

const notojp = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-noto-sans-jp" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-playfair" });

export default function Ayaka() {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const textRef1 = useRef<HTMLHeadingElement | null>(null);
  const textRef2 = useRef<HTMLHeadingElement | null>(null);
  const spanRef1 = useRef<HTMLSpanElement | null>(null);
  const spanRef2 = useRef<HTMLSpanElement | null>(null);
  const spanRef3 = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const mouse = { x: null, y: null, radius: 100 };
    window.addEventListener("mousemove", (e) => { mouse.x = e.x; mouse.y = e.y; });

    class Particle {
      x; y; size; baseX; baseY; density; velocityY;
      constructor(x, y) { this.x = x; this.y = y; this.size = Math.random() * 2 + 1; this.baseX = x; this.baseY = y; this.density = Math.random() * 30 + 1; this.velocityY = Math.random() * 0.5 + 0.2; }
      draw() { ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.closePath(); ctx.fill(); }
      update() {
        let dx = mouse.x - this.x; let dy = mouse.y - this.y; let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) { let forceDirectionX = dx / distance; let forceDirectionY = dy / distance; let maxDistance = mouse.radius; let force = (maxDistance - distance) / maxDistance; this.x -= forceDirectionX * force * this.density; this.y -= forceDirectionY * force * this.density; }
        else { let dx = this.baseX - this.x; let dy = this.baseY - this.y; this.x += dx * 0.05; this.y += dy * 0.05; }
        this.y += this.velocityY; if (this.y > canvas.height) { this.y = 0; this.x = Math.random() * canvas.width; }
      }
    }

    class Shape {
      x; y; size; type; color; velocityY; velocityX; rotation; rotationSpeed;
      constructor(x, y, type) {
        this.x = x; this.y = y; this.size = Math.random() * 20 + 10; this.type = type; this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
        this.velocityY = Math.random() * 1 + 0.5; this.velocityX = Math.random() * 0.5 - 0.25; this.rotation = Math.random() * Math.PI * 2; this.rotationSpeed = Math.random() * 0.02 - 0.01;
      }
      draw() {
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rotation); ctx.fillStyle = this.color;
        if (this.type === "triangle") { ctx.beginPath(); ctx.moveTo(0, -this.size / 2); ctx.lineTo(-this.size / 2, this.size / 2); ctx.lineTo(this.size / 2, this.size / 2); ctx.closePath(); ctx.fill(); }
        else if (this.type === "rectangle") ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
        else if (this.type === "square") ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
      update() { this.y += this.velocityY; this.x += this.velocityX; this.rotation += this.rotationSpeed; if (this.y > canvas.height + this.size) { this.y = -this.size; this.x = Math.random() * canvas.width; } }
    }

    let particlesArray = [];
    let shapesArray = [];

    function initParticles() { particlesArray = []; for (let i = 0; i < 150; i++) particlesArray.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height)); }
    function initShapes() { shapesArray = []; const types = ["triangle", "rectangle", "square"]; for (let i = 0; i < 30; i++) shapesArray.push(new Shape(Math.random() * canvas.width, Math.random() * canvas.height, types[Math.floor(Math.random() * types.length)])); }

    initParticles();
    initShapes();

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach(p => { p.update(); p.draw(); });
      shapesArray.forEach(s => { s.update(); s.draw(); });
      requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); initShapes(); });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const img = imgRef.current; const text1 = textRef1.current; const text2 = textRef2.current;
      const span1 = spanRef1.current; const span2 = spanRef2.current; const span3 = spanRef3.current;
      const hero = document.querySelector(".hero"); if (!hero) return;
      const rect = hero.getBoundingClientRect(); const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      if (img) { const scale = 6 - 5.9 * progress; const translateY = 100 * progress; img.style.transform = `translateY(${translateY}px) scale(${scale})`; }
      if (text1) { const translateX = 1200 - 2000 * progress; const scale = 5 + 3 * progress; text1.style.transform = `translateX(-${translateX}px) scale(${scale})`; }
      if (text2) { const translateX = 1200 - 2000 * progress; const scale = 5 + 3 * progress; text2.style.transform = `translateX(${translateX}px) scale(${scale})`; }
      if (span1) { const translateX = 1100 - 2000 * progress; span1.style.transform = `translateX(${translateX}px)`; }
      if (span2) { const translateX = 1100 - 2000 * progress; span2.style.transform = `translateX(${translateX}px)`; }
      if (span3) { const translateX = 1100 - 2000 * progress; span3.style.transform = `translateX(${translateX}px)`; }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section id="target-section" className="hero w-screen relative h-[200vh]">
        <canvas ref={canvasRef} className="absolute bottom-0 left-0 w-full h-full z-0" />
        <div className="bg-gray-300 h-[50vh] absolute bottom-0 w-screen">
          <div className="bg-gray-950 w-full flex items-center gap-10 py">
            <span ref={spanRef1} className={`${playfair.variable} font-serif antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
            <span ref={spanRef2} className={`${playfair.variable} font-serif antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
            <span ref={spanRef3} className={`${playfair.variable} font-serif antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
          </div>
        </div>
        <div className="sticky top-0 h-screen flex items-center justify-center z-10">
          <Image ref={imgRef} src={ayaka} alt="Ayaka Hero" priority className="w-[200px] transition-transform ease-out will-change-transform pointer-events-none rounded-lg" />
        </div>
        <h1 ref={textRef1} className={`${playfair.variable} font-serif text-5xl font-bold mb-4 z-10 mix-blend-difference absolute bottom-[30%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white`}>Kamisato</h1>
        <h1 ref={textRef2} className={`${playfair.variable} font-serif text-5xl font-bold mb-4 z-10 mix-blend-difference absolute bottom-[13%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white`}>Ayaka</h1>
        <h1 className={`${notojp.variable} font-serif text-xl font-bold mb-4 z-10 mix-blend-difference absolute bottom-10 right-20 text-white`}>神里綾華</h1>
      </section>
    </>
  );
}
