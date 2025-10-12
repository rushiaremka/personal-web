"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

export default function Header() {
  const imgRef1 = useRef<HTMLImageElement | null>(null);
  const labelRef = useRef<HTMLAnchorElement | null>(null);
  const lastScrollY = useRef(0);

  const [showHeaderImage, setShowHeaderImage] = useState(false);
  const [headerActive, setHeaderActive] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // LOGIKA UNTUK HIDE/SHOW HEADER
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      lastScrollY.current = currentScrollY;

      // Logika Animasi yang sudah ada
      const img = imgRef1.current;
      const header = document.querySelector(".header") as HTMLElement;
      if (!header) return;

      const rect = header.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);

      if (img) {
        const translateX = 100 - 100 * progress;
        img.style.transform = `translateX(${translateX}px)`;
      }

      const target = document.querySelector("#target-section");
      const thirdSection = document.querySelector("#third-section");
      if (!target || !thirdSection) return;

      const targetRect = target.getBoundingClientRect();
      const thirdRect = thirdSection.getBoundingClientRect();

      setHeaderActive(targetRect.top <= window.innerHeight * 0.5);
      setShowHeaderImage(thirdRect.top <= 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`header box-border bg-transparent backdrop-blur-xl fixed z-90 w-full flex items-center justify-between transition-all duration-300 py-5 px-20 ${isHeaderVisible ? "translate-y-0" : "-translate-y-full"}`}
      style={{ paddingLeft: "5rem", paddingRight: "5rem", paddingTop: "1.25rem", paddingBottom: "1.25rem" }}
    >
      {showHeaderImage && (
        <div className="flex-none flex items-center justify-center z-10">
          <Image
            ref={imgRef1}
            src="/images/ayaka.webp"
            alt="Ayaka Hero"
            priority
            className="w-[70px] transition-transform ease-out will-change-transform pointer-events-none rounded-lg"
          />
        </div>
      )}

      <Link href="/" ref={labelRef} className={`${playfair.className} animate-marquee antialiased text-2xl px-4 py-2 rounded inline-block font-bold text-gray-800`}>
        <span className="text-gray-800">RIZAL AMRI</span>
      </Link>

      <nav className="flex-none">
        <ul className="flex flex-row items-center gap-5 text-lg">
            <li>
              <Link href="/About" className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">About</span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">About</span>
              </Link>
            </li>
            <li>
              <Link href="/StudyArchive" className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Study Archive</span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Study Archive</span>
              </Link>
            </li>
            <li>
              <Link href="/Gallery" className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Gallery</span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Gallery</span>
              </Link>
            </li>
            <li>
              <Link href="/TesParticle" className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Test</span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Test</span>
              </Link>
            </li>
            <li>
              <Link href="/Playground" className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Playground</span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Playground</span>
              </Link>
            </li>
        </ul>
      </nav>

      <Link href="/TesParticle" className="relative overflow-hidden inline-block group flex-none text-lg">
        <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Contact Us</span>
        <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">Contact Us</span>
      </Link>
    </header>
  );
}
