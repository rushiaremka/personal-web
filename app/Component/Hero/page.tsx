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
  "polygon(0% 0%, 28% 4%, 22% 28%, 0% 35%)",
  "polygon(28% 4%, 58% 0%, 52% 26%, 22% 28%)",
  "polygon(58% 0%, 100% 6%, 100% 32%, 52% 26%)",
  "polygon(0% 35%, 22% 28%, 36% 68%, 8% 100%)",
  "polygon(22% 28%, 52% 26%, 48% 68%, 36% 68%)",
  "polygon(52% 26%, 100% 32%, 100% 100%, 48% 68%)",
  "polygon(8% 100%, 36% 68%, 48% 68%, 100% 100%)",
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
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-200 via-gray-300 to-gray-100 flex flex-col md:flex-row items-center justify-center relative overflow-hidden ">
      {/* Left text block */}
      <div className="md:w-1/2 w-full flex flex-col items-center md:items-start text-center md:text-left p-6 md:pl-12">
        <p
          className={`${bebas.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800 leading-tight`}
        >
          Even beneath the snow, elegance never fades.
        </p>
        <p
          className={`${bebas.className} text-base sm:text-lg md:text-xl text-gray-600 mt-4 max-w-lg`}
        >
          Crafting refined interfaces — where every pixel flows like falling
          petals in the frost.
        </p>
      </div>

      {/* Shards visual */}
      <div
        className="relative w-full md:w-full h-[50vh] md:h-screen mt-10 md:mt-0 perspective-[1000px]"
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
                scale: hovered === i ? 1.06 : 1,
                transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                filter:
                  hovered === i
                    ? "brightness(1.15) contrast(1.05)"
                    : "brightness(1) contrast(1)",
              }}
              className="w-full h-full"
            >
              <Image
                src="/images/ayaka-sex3.gif"
                alt={`Ayaka Shard ${i}`}
                unoptimized
                width={400}
                height={400}
                className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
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
