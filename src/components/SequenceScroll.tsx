"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useTransform, motion, useSpring } from "motion/react";
import { getPreloadManager } from "@/lib/PreloadManager";

interface SequenceScrollProps {
  totalFrames?: number;
  backgroundColor?: string;
  fileExtension?: "png" | "webp";
}

export default function SequenceScroll({
  totalFrames = 192,
  backgroundColor = "#0a0a0a",
  fileExtension = "webp"
}: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 20,
    restDelta: 0.001,
  });

  // Initialize from PreloadManager cache
  useEffect(() => {
    const manager = getPreloadManager({ totalFrames, fileExtension, concurrency: 10 });

    if (manager.isReady()) {
      imageCache.current = manager.getCache() as Map<number, HTMLImageElement>;
      setIsReady(true);
      return;
    }

    const unsubscribe = manager.onProgress((progress) => {
      if (progress.percentage >= 100) {
        imageCache.current = manager.getCache() as Map<number, HTMLImageElement>;
        setIsReady(true);
      }
    });

    return () => unsubscribe();
  }, [totalFrames, fileExtension]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let lastFrame = 0;

    const unsubscribe = smoothProgress.on("change", (value) => {
      const frameIndex = Math.min(
        Math.floor(value * totalFrames),
        totalFrames - 1
      );

      if (frameIndex !== lastFrame) {
        lastFrame = frameIndex;

        const img = imageCache.current.get(frameIndex);
        if (!img || !img.complete) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;

        let drawWidth, drawHeight, drawX, drawY;

        if (imgRatio > canvasRatio) {
          drawHeight = canvas.height;
          drawWidth = img.width * (canvas.height / img.height);
          drawX = (canvas.width - drawWidth) / 2;
          drawY = 0;
        } else {
          drawWidth = canvas.width;
          drawHeight = img.height * (canvas.width / img.width);
          drawX = 0;
          drawY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }
    });

    return () => unsubscribe();
  }, [smoothProgress, totalFrames]);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      ref={containerRef}
      className="sequence-container"
      style={{ backgroundColor }}
    >
      <div className="sequence-canvas-wrapper">
        <canvas
          ref={canvasRef}
          className="sequence-canvas"
          style={{ backgroundColor }}
        />
      </div>

      <motion.div
        className="overlay-text center"
        style={{ opacity: useTransform(smoothProgress, [0, 0.12], [1, 0]) }}
      >
        <motion.div
          className="overlay-text-content"
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="badge">AI Assistant</div>
          <h1>
            AI<span>DT</span>PHP
          </h1>
          <p>Asisten AI untuk DTPHP</p>
        </motion.div>
      </motion.div>

      <motion.div
        className="overlay-text left"
        style={{
          opacity: useTransform(
            smoothProgress,
            [0.2, 0.3, 0.5, 0.6],
            [0, 1, 1, 0]
          ),
        }}
      >
        <motion.div
          className="overlay-text-content"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="badge">Evolusi</div>
          <h2>
            Dimulai dari
            <br />
            perangkat sederhana
          </h2>
          <p>
            Transformasi digital untuk
            <br />
            mendukung kerja DTPHP
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="overlay-text right"
        style={{
          opacity: useTransform(
            smoothProgress,
            [0.5, 0.6, 0.8, 0.9],
            [0, 1, 1, 0]
          ),
        }}
      >
        <motion.div
          className="overlay-text-content"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="badge">Transformasi</div>
          <h2>
            Bertransformasi
            <br />
            menjadi sistem cerdas
          </h2>
          <p>
            Sistem yang membantu analisis data
            <br />
            pertanian secara otomatis
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="overlay-text center"
        style={{
          opacity: useTransform(smoothProgress, [0.85, 0.95], [0, 1]),
          pointerEvents: "none",
        }}
      >
        <motion.div
          className="overlay-text-content text-center"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="badge">Akses Sekarang</div>
          <h2>
            Mulai Gunakan
            <br />
            <span style={{ color: "var(--accent)" }}>AIDTPHP</span>
          </h2>
          <p>
            Hubungi admin untuk mendapatkan akses
            <br />
            asisten AI internal DTPHP
          </p>
          <div className="mt-10" style={{ pointerEvents: "auto" }}>
            <MagneticButton />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function MagneticButton() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setPosition({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return (
    <motion.button
      ref={buttonRef}
      className="magnetic-btn"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <span>Hubungi Kami</span>
    </motion.button>
  );
}