"use client";
import ParticlesReverseMagnet from "../ParticleMagnet/page";
// import { useEffect , useRef} from "react";


export default function Footer() {
  // const contRef = useRef<HTMLDivElement | null> (null);
  // const footerRef = useRef<HTMLDivElement | null> (null);
  // useEffect(() => {
  //   const cont = contRef.current;
  //   const footer = footerRef.current;
  //   if (!cont || !footer) return;

  //   const viewportHeight = window.innerHeight;
  //   const offsetStart = viewportHeight * 0.8;
  //   const rect = cont.getBoundingClientRect();
  //   const adjustTop = rect.top - offsetStart;
  //   const progress = Math.min(Math.max(-adjustTop / rect.height, 0), 1.5);

  //   const ty = 0 - 200 * progress;
  //   footer.style.transform = `translateY(${ty}px)`;
  // },[]);
  return (
    <div className="w-screen h-screen">
      <div className="w-full h-screen bg-gray-800 text-white flex items-center justify-center relative">
        <span className="z-10">Saiful Fyna 2027</span>
        <ParticlesReverseMagnet />
      </div>
    </div>
  );
}