"use client";
import { Bebas_Neue } from "next/font/google";
import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas-neue",
});

const shards = [
  "polygon(0% 0%, 30% 0%, 25% 35%, 0% 40%)",
  "polygon(30% 0%, 60% 0%, 55% 30%, 25% 35%)",
  "polygon(60% 0%, 100% 0%, 95% 40%, 55% 30%)",
  "polygon(0% 40%, 25% 35%, 35% 70%, 5% 100%)",
  "polygon(25% 35%, 55% 30%, 50% 70%, 35% 70%)",
  "polygon(55% 30%, 95% 40%, 100% 100%, 50% 70%)",
  "polygon(5% 100%, 35% 70%, 50% 70%, 100% 100%)",
];

export default function Hero() {
  const [hovered, setHovered] = useState<number | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const rotateX = useTransform(mouseY, [0, 800], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 1200], [-8, 8]);

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-200 via-gray-300 to-gray-100 flex flex-row items-center justify-center relative overflow-hidden">
      {/* Left text block */}
      <div className="max-w-xl z-20 p-8 backdrop-blur-sm bg-white/20 rounded-3xl shadow-xl">
        <p
          className={`${bebas.className} text-5xl text-left text-gray-800 leading-tight`}
        >
          Even beneath the snow, elegance never fades.
        </p>
        <p
          className={`${bebas.className} text-lg text-gray-600 mt-4`}
        >
          Crafting refined interfaces — where every pixel flows like falling
          petals in the frost.
        </p>
      </div>

      {/* Shards visual */}
      <div
        className="w-[500px] h-[500px] relative perspective-[1000px]"
        onMouseMove={handleMouseMove}
      >
        {shards.map((path, i) => (
          <motion.div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              clipPath: path,
              perspective: 800,
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-0"
          >
            <motion.div
              style={{
                rotateX: hovered === i ? rotateX : 0,
                rotateY: hovered === i ? rotateY : 0,
                scale: hovered === i ? 1.08 : 1,
                transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                filter:
                  hovered === i
                    ? "brightness(1.2) contrast(1.1) saturate(1.1)"
                    : "brightness(1) contrast(1) saturate(1)",
              }}
              className="w-full h-full"
            >
              <Image
                src="/images/ayaka-pedang.gif"
                alt={`Ayaka Shard ${i}`}
                width={260}
                height={260}
                className="absolute top-0 left-0 w-full h-full object-cover"
                style={{
                  clipPath: path,
                }}
              />

              {/* subtle reflection overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-30 mix-blend-overlay rounded-lg"
                animate={{
                  opacity: [0.2, 0.35, 0.2],
                  scale: [1, 1.03, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              />
            </motion.div>
          </motion.div>
        ))}

        {/* shimmer sweep effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
