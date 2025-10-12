"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react"; 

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
  const [, setHeaderActive] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide / show header saat scroll
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      lastScrollY.current = currentScrollY;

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

  // Tutup menu otomatis saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`header fixed z-50 w-full flex items-center justify-between transition-all duration-300 px-6 md:px-20 py-4 backdrop-blur-xl ${
        isHeaderVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Left: Logo Image */}
      {showHeaderImage && (
        <div className="flex-none flex items-center justify-center z-10">
          <Image
            ref={imgRef1}
            src="/images/ayaka.webp"
            alt="Ayaka Hero"
            priority
            className="w-[60px] md:w-[70px] transition-transform ease-out rounded-lg pointer-events-none"
          />
        </div>
      )}

      {/* Middle: Label */}
      <Link
        href="/"
        ref={labelRef}
        className={`${playfair.className} text-xl md:text-2xl font-bold text-gray-800`}
      >
        RIZAL AMRI
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex flex-none">
        <ul className="flex flex-row items-center gap-6 text-lg">
          {[
            ["About", "/About"],
            ["Study Archive", "/StudyArchive"],
            ["Gallery", "/Gallery"],
            ["Test", "/TesParticle"],
            ["Playground", "/Playground"],
          ].map(([label, href]) => (
            <li key={label}>
              <Link href={href} className="relative overflow-hidden inline-block group">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">
                  {label}
                </span>
                <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop Contact */}
      <Link
        href="/TesParticle"
        className="hidden lg:inline-block relative overflow-hidden group text-lg"
      >
        <span className="block transition-transform duration-300 group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">
          Contact Us
        </span>
        <span className="absolute left-0 block transition-transform duration-300 translate-y-full group-hover:-translate-y-full text-gray-800 group-hover:text-sky-400">
          Contact Us
        </span>
      </Link>

      {/* Mobile: Toggle Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="lg:hidden text-gray-800"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 w-full bg-white/80 backdrop-blur-xl shadow-md"
        >
          <ul className="flex flex-col items-center py-4 gap-4 text-lg">
            {[
              ["About", "/About"],
              ["Study Archive", "/StudyArchive"],
              ["Gallery", "/Gallery"],
              ["Test", "/TesParticle"],
              ["Playground", "/Playground"],
              ["Contact Us", "/TesParticle"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-800 hover:text-sky-400 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  );
}
