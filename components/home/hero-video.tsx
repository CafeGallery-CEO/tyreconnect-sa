"use client";
import { useEffect, useRef } from "react";

// Looping background video from the MotionSites free backgrounds shelf. Paused for reduced-motion users.
const SRC = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260629_021419_291eb2af-5ed4-45a0-a1d6-3ef58f4bca0b.mp4";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-navy-900">
      <video ref={ref} className="h-full w-full object-cover opacity-60" src={SRC} autoPlay muted loop playsInline preload="metadata" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/55 to-navy-900" />
    </div>
  );
}
