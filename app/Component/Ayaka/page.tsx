"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
    const [flakes, setFlakes] = useState<
        { left: number; size: number; top: number; speed: number; opacity: number }[]
    >([]);
    const contRef = useRef<HTMLDivElement | null>(null);

    const animationRef = useRef<number | null>(null);

    useEffect(() => {
        const flakeCount = 1000;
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

    useEffect(() => {
        const handleScroll = () => {
            const img = imgRef.current;
            const text1 = textRef1.current; 
            const text2 = textRef2.current;
            const span1 = spanRef1.current; 
            const span2 = spanRef2.current; 
            const span3 = spanRef3.current;
            const cont = contRef.current;
            const hero = document.querySelector(".hero"); 
            if (!hero) return;
            const rect = hero.getBoundingClientRect(); 
            const progress = Math.min(Math.max(-rect.top / rect.height, 0), 0.4);
            if (img) { const scale = 6 - 5.9 * progress; const translateY = 20 * progress; img.style.transform = `translateY(${translateY}px) scale(${scale})`; }
            if (text1) { const translateX = 1200 - 2400 * progress; const scale = 3 + 3 * progress; text1.style.transform = `translateX(-${translateX}px) scale(${scale})`; }
            if (text2) { const translateX = 1200 - 2400 * progress; const scale = 3 + 3 * progress; text2.style.transform = `translateX(${translateX}px) scale(${scale})`; }
            if (span1) { const translateX = 1100 - 2700 * progress; span1.style.transform = `translateX(${translateX}px)`; }
            if (span2) { const translateX = 1100 - 2700 * progress; span2.style.transform = `translateX(${translateX}px)`; }
            if (span3) { const translateX = 1100 - 2700 * progress; span3.style.transform = `translateX(${translateX}px)`; }
            if (cont) { const gap = 400 * progress; const scaleX = 0.1 + 5 * progress; cont.style.gap = `${gap}px`; cont.style.transform = `scaleX(${scaleX})`;}
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return (
        <>
        <section id="target-section" className="hero w-screen relative h-[200vh] bg-gray-200 transform translate-y-2">
            <div ref={contRef} className="h-full absolute top-0 w-screen overflow-hidden flex flex-row justify-center gap-40">
                <div className="bg-black h-full w-[2%] relative">
                    <div className="w-full h-full row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-white)]/20 "></div>
                </div>
                <div className="bg-black h-full w-[2%] relative">
                    <div className="w-full h-full row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-white)]/20 "></div>
                </div>
                <div className="bg-black h-full w-[2%] relative">
                    <div className="w-full h-full row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-white)]/20 "></div>
                </div>
                <div className="bg-black h-full w-[2%] relative">
                    <div className="w-full h-full row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-white)]/20 "></div>
                </div>
            </div>
            <div className="bg-gray-300 h-[50vh] absolute bottom-0 w-screen overflow-hidden">
                <div className="relative w-full h-full">
                    <div className="bg-gray-950 w-full flex items-center gap-10 py">
                        <span ref={spanRef1} className={`${playfair.className} antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
                        <span ref={spanRef2} className={`${playfair.className} antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
                        <span ref={spanRef3} className={`${playfair.className} antialiased text-4xl text-gray-100 text-nowrap`}>Crafting clean, efficient, and modern web experiences.</span>
                    </div>
                    <div className=" pointer-events-none z-0">
                        {flakes.map((flake, index) => (
                        <div
                            key={index}
                            className="absolute text-black select-none"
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
                </div>
            </div>
            <div className="sticky top-0 h-screen flex items-center justify-center z-10">
                <Image ref={imgRef} src="/images/ayaka.webp" unoptimized alt="Ayaka Hero" width={1} height={1} priority className="w-[200px] transition-transform ease-out will-change-transform pointer-events-none rounded-lg" />
                </div>
                <h1 ref={textRef1} className={`${playfair.className} text-5xl font-bold mb-4 z-80 mix-blend-difference absolute bottom-[35%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white`}>Kamisato</h1>
                <h1 ref={textRef2} className={`${playfair.className} text-5xl font-bold mb-4 z-80 mix-blend-difference absolute bottom-[13%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white`}>Ayaka</h1>
                <div className={`${notojp.className} text-xl font-bold mb-4 z-10 absolute bottom-80 right-20 text-gray-800`}>
                    <span className="">神里</span>
                    <span>綾華</span>
                </div>
        </section>
        </>
    );
}
