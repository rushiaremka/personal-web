"use client";
import { useEffect, useRef, useState } from "react";
import { Bebas_Neue } from "next/font/google";
import { motion, useAnimation } from "framer-motion";
import Ayaka from "../Ayaka/page";
import HeroClose from "../HeroClose/page";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas-neue",
});

export default function Transition() {
  const divRef = useRef<HTMLDivElement | null>(null);
  const spansRef = useRef<HTMLSpanElement[]>([]);
  const controls = useAnimation();
  const lastScrollY = useRef(0);
  const [direction, setDirection] = useState<"left" | "right">("left");

  useEffect(() => {
    const handleScroll = () => {
      const div = divRef.current;
      if (!div) return;

      const cont = document.querySelector(".cont");
      if (!cont) return;

      const viewportHeight = window.innerHeight;
      const offsetStart = viewportHeight * 0.8;
      const rect = cont.getBoundingClientRect();
      const adjustedTop = rect.top - offsetStart;

      const progress = Math.min(Math.max(-adjustedTop / rect.height, 0), 1.5);
      div.style.transform = `translateY(${progress * -100}px)`;

      // --- Detect scroll direction ---
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        // Scroll ke bawah
        if (direction !== "left") setDirection("left");
      } else if (currentScrollY < lastScrollY.current) {
        // Scroll ke atas
        if (direction !== "right") setDirection("right");
      }
      lastScrollY.current = currentScrollY;

      // Efek depth horizontal
      spansRef.current.forEach((span, i) => {
        const offset = i * 10;
        const translateX =
          (progress * (direction === "left" ? -100 : 100)) - offset;
        span.style.transform = `translateX(${translateX}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [direction]);

  // Ganti arah looping animasi setiap kali state `direction` berubah
  useEffect(() => {
    controls.start({
      x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        duration: 10,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [direction, controls]);

  return (
    <div className="cont w-screen bg-transparent">
      <div
        ref={divRef}
        className="w-full py-5 transition-transform duration-200 ease bg-gradient-to-b from-gray-800 to-slate-700"
      >
        <motion.div
          className={`flex whitespace-nowrap ${bebas.className} text-[20rem] font-bold text-white tracking-widest`}
          animate={controls}
        >
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) spansRef.current[i] = el;
              }}
              className="mx-8 transition-transform duration-200 ease"
            >
              RIZAL AMRI ROZAQI
            </span>
          ))}
        </motion.div>
        <Ayaka/>
        <HeroClose/>
      </div>
    </div>
  );
}
