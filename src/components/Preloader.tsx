"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getPreloadManager, PreloadProgress } from "@/lib/PreloadManager";

interface PreloaderProps {
  onComplete: () => void;
  totalFrames?: number;
  fileExtension?: "png" | "webp";
}

export default function Preloader({
  onComplete,
  totalFrames = 192,
  fileExtension = "webp"
}: PreloaderProps) {
  const [progress, setProgress] = useState<PreloadProgress>({
    loaded: 0, total: totalFrames, bytesLoaded: 0, bytesTotal: 0, percentage: 0
  });
  const [isVisible, setIsVisible] = useState(true);
  const [loadingPhase, setLoadingPhase] = useState("Memuat");
  const onCompleteRef = useRef(onComplete);

  useEffect(() => { onCompleteRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    const manager = getPreloadManager({ totalFrames, fileExtension, concurrency: 10 });

    const unsubscribe = manager.onProgress((prog) => {
      setProgress(prog);
    });

    manager.preloadAll()
      .then(() => {
        setProgress(prev => ({ ...prev, percentage: 100 }));
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => onCompleteRef.current(), 600);
        }, 400);
      })
      .catch((error) => {
        console.error('Preload failed:', error);
        setIsVisible(false);
        setTimeout(() => onCompleteRef.current(), 600);
      });

    return () => unsubscribe();
  }, [totalFrames, fileExtension]);

  useEffect(() => {
    const phases = [
      { threshold: 0, text: "Memuat" },
      { threshold: 10, text: "Mengunduh gambar" },
      { threshold: 40, text: "Memproses frame" },
      { threshold: 70, text: "Hampir selesai" },
      { threshold: 95, text: "Menyelesaikan" }
    ];
    const currentPhase = [...phases].reverse().find(p => progress.percentage >= p.threshold);
    if (currentPhase) setLoadingPhase(currentPhase.text);
  }, [progress.percentage]);

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
        >
          <motion.div
            className="preloader-logo"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          >
            AI<span>DT</span>PHP
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              className="preloader-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="preloader-progress"
                initial={{ width: 0 }}
                animate={{ width: `${progress.percentage}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="preloader-text">{loadingPhase}... {progress.loaded}/{progress.total}</span>
              <span className="preloader-text font-bold text-[var(--accent)]">
                {progress.percentage}%
              </span>
            </motion.div>

            {progress.bytesTotal > 0 && (
              <motion.div
                className="text-xs text-[var(--text-dim)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.5 }}
              >
                {formatBytes(progress.bytesLoaded)} / {formatBytes(progress.bytesTotal)}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-xs tracking-[0.2em] text-[var(--text-dim)] uppercase">
              Dinas TPHPT Sarolangun, Jambi
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}