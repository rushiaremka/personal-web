"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ayaka from "@/assets/images/ayaka.webp";

export default function Ayaka() {
  const [flakes, setFlakes] = useState<
    { left: number; size: number; top: number; speed: number; opacity: number }[]
  >([]);

  const animationRef = useRef<number>();

  useEffect(() => {
    const flakeCount = 100;
    const newFlakes = [];
    for (let i = 0; i < flakeCount; i++) {
      newFlakes.push({
        left: Math.random() * window.innerWidth,
        top: Math.random() * window.innerHeight,
        size: Math.random() * 4 + 2,
        speed: Math.random() * 1 + 0.5,
        opacity: Math.random(),
      });
    }
    setFlakes(newFlakes);

    const animate = () => {
      setFlakes((prev) =>
        prev.map((flake) => {
          let newTop = flake.top + flake.speed;
          if (newTop > window.innerHeight) {
            newTop = 0;
          }
          return { ...flake, top: newTop };
        })
      );
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationRef.current!);
  }, []);

  return (
    <div className="relative w-screen h-[200vh] bg-gray-300 overflow-hidden">
      {/* Efek Salju */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {flakes.map((flake, index) => (
          <div
            key={index}
            className="absolute text-white select-none"
            style={{
              left: `${flake.left}px`,
              top: `${flake.top}px`,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
            }}
          >
            ❄
          </div>
        ))}
      </div>

      {/* Konten Hero */}
      <section className="hero relative w-screen h-[200vh] flex flex-col items-center justify-center">
        <div className="sticky top-0 h-screen flex items-center justify-center z-10">
          <Image
            src={ayaka}
            alt="Ayaka Hero"
            priority
            className="w-[200px] rounded-lg pointer-events-none"
          />
        </div>
        <h1 className="absolute bottom-[30%] text-5xl font-serif font-bold text-white z-10">
          Kamisato
        </h1>
        <h1 className="absolute bottom-[13%] text-5xl font-serif font-bold text-white z-10">
          Ayaka
        </h1>
        <h1 className="absolute bottom-10 right-20 text-xl font-serif font-bold text-gray-300 z-10">
          神里綾華
        </h1>
      </section>
    </div>
  );
}
