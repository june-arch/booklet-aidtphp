"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "motion/react";

interface StatProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  index: number;
}

function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
  label,
  index,
}: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.01,
  });

  const displayValue = useTransform(springValue, (latest) =>
    Math.round(latest)
  );

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    }
  }, [isInView, value, springValue, hasAnimated]);

  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    const unsubscribe = displayValue.on("change", (v) => {
      setDisplayNumber(v);
    });
    return () => unsubscribe();
  }, [displayValue]);

  return (
    <motion.div
      ref={ref}
      className="stat-item"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="stat-number">
        {prefix}
        {displayNumber}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

export default function StatsSection() {
  const stats = [
    { value: 24, suffix: "/7", prefix: "", label: "Layanan Nonstop" },
    { value: 1000, suffix: "+", prefix: "", label: "Permintaan Ditangani" },
    { value: 98, suffix: "%", prefix: "", label: "Tingkat Akurasi" },
    { value: 50, suffix: "K+", prefix: "", label: "Warga Terlayani" },
  ];

  return (
    <section className="stats-section -mt-[100vh] relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Dampak Kami</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9]">
            Angka yang
            <br />
            <span className="text-[var(--accent)]">Berbicara</span>
          </h2>
        </motion.div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <AnimatedNumber
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
              label={stat.label}
              index={index}
            />
          ))}
        </div>

        <motion.div
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <StatHighlight
            title="Respon Time"
            value="< 3 detik"
            description="Rata-rata waktu respons sistem"
            index={0}
          />
          <StatHighlight
            title="Uptime"
            value="99.9%"
            description="Ketersediaan sistem 24/7 tanpa henti"
            index={1}
          />
          <StatHighlight
            title="Bahasa"
            value="ID & EN"
            description="Multilingual support"
            index={2}
          />
        </motion.div>

        <motion.div
          className="mt-20 p-6 md:p-8 bg-[var(--background)] rounded-2xl border border-white/5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)]">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-lg">Sumber Data Resmi</p>
              <p className="text-sm text-[var(--text-muted)]">Data berasal dari dokumen resmi pemerintah</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["LPPD", "LAKIP", "Renstra", "Statistik DTPHP"].map((doc) => (
              <div key={doc} className="text-center p-3 bg-[var(--espresso)] rounded-lg">
                <p className="text-sm font-medium text-[var(--accent)]">{doc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface StatHighlightProps {
  title: string;
  value: string;
  description: string;
  index: number;
}

function StatHighlight({ title, value, description, index }: StatHighlightProps) {
  return (
    <motion.div
      className="relative p-6 bg-[var(--background)] rounded-xl border border-white/5 group hover:border-[var(--accent)]/30 transition-colors"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="absolute top-0 left-0 w-12 h-12 bg-[var(--accent)]/10 rounded-lg flex items-center justify-center mb-4">
        <span className="text-[var(--accent)] text-xl">→</span>
      </div>
      <p className="text-xs uppercase tracking-widest text-[var(--accent)] mb-2 mt-8">
        {title}
      </p>
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-sm text-[var(--text-muted)]">{description}</p>
    </motion.div>
  );
}
