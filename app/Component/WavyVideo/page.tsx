/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function WavyIntroVideo() {
  const controls = useAnimation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const hasPlayed = localStorage.getItem("introPlayed");
    if (!hasPlayed) {
      setShowVideo(true);
      localStorage.setItem("introPlayed", "true");
    }
  }, []);

  const handleVideoEnd = async () => {
    // Jalankan animasi "gelombang memotong"
    await controls.start({
      clipPath: [
        "path('M0,0 L100%,0 L100%,100% L0,100% Z')",
        "path('M0,30 Q50,50 100%,30 L100%,100% L0,100% Z')",
        "path('M0,100 Q50,120 100%,100 L100%,100% L0,100% Z')",
      ],
      opacity: [1, 0.8, 0.4, 0],
      transition: { duration: 2, ease: "easeInOut" },
    });
    setTimeout(() => setShowVideo(false), 1500);
  };

  if (!showVideo) return null;

  return (
    <motion.div
      animate={controls}
      initial={{
        clipPath: "path('M0,0 L100%,0 L100%,100% L0,100% Z')",
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      {/* <video
        ref={videoRef}
        src="/videos/ayaka-tutor.mp4"
        className="w-full h-full object-cover"
        onEnded={handleVideoEnd}
        autoPlay
      /> */}
    </motion.div>
  );
}
