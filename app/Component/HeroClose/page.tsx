"use client";
import { Bebas_Neue } from "next/font/google";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useEffect } from "react";

const bebas = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-bebas-neue" });

export default function HeroClose() {
    return (
        <div className=" w-screen bg-gradient-to-b from-gray-300 from-60% to-gray-500  flex items-center justify-center flex-col py-10 h-screen">
            <div className="flex flex-col items-center container-xs">
                <p className={`${bebas.className} py-20 text-5xl md:text-8xl text-gray-800 text-right w-full`}>雪の下にも、情熱がある。</p>
                <div className="relative flex flex-col items-center w-full">
                    <p className={`${bebas.className} py-20 text-2xl md:text-4xl text-gray-800 text-right w-full`}>Even beneath the snow, passion burns.</p>
                </div>
            </div>
        </div>
    );
}