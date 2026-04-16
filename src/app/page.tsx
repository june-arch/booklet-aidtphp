"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import BentoCards from "@/components/BentoCards";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";

const SequenceScroll = dynamic(() => import("@/components/SequenceScroll"), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setShowContent(true);
    }
  }, [isLoading]);

  return (
    <LenisProvider>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} fileExtension="webp" />}

      <main
        className={`transition-opacity duration-700 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar />

        <SequenceScroll totalFrames={192} backgroundColor="#0a0a0a" fileExtension="webp" />

        <div className="relative z-10 bg-[var(--background)]">
          <AboutSection />
          <BentoCards />
          <CTASection />
          <Footer />
        </div>
      </main>
    </LenisProvider>
  );
}
