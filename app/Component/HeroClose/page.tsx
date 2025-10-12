"use client";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas-neue",
});

export default function HeroClose() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-300 from-60% to-gray-500 px-6 py-16">
      <div className="w-full max-w-6xl text-gray-800">
        {/* Japanese Text */}
        <h1
          className={`${bebas.className} text-center md:text-right text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight`}
        >
          雪の下にも、情熱がある。
        </h1>

        {/* English Text */}
        <p
          className={`${bebas.className} mt-10 text-center md:text-right text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-wide`}
        >
          Even beneath the snow, passion burns.
        </p>
      </div>
    </section>
  );
}
