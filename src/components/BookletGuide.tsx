"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

const bookletChapters = [
  {
    id: "01",
    title: "Pendahuluan",
    subtitle: "Kenali Sistem AIDTPHP",
    tagline: "AI Assistant untuk Pertanian Kabupaten Sarolangun",
    description: "AIDTPHP adalah sistem AI yang memahami pertanyaan bahasa alami mengenai data pertanian Kabupaten Sarolangun.",
    features: [
      { icon: "💬", title: "Chat Natural", desc: "Bahasa Indonesia sehari-hari" },
      { icon: "📊", title: "Analisis Data", desc: "Produksi & produktivitas" },
      { icon: "📄", title: "Generate PDF", desc: "Laporan profesional" },
      { icon: "📁", title: "Akses Dokumen", desc: "Renstra, Renja, LAKIP" },
    ],
    stats: [
      { value: "24/7", label: "Akses" },
      { value: "<3s", label: "Respon" },
      { value: "100%", label: "Akurat" },
    ],
    color: "#4EC864",
  },
  {
    id: "02",
    title: "Cara Akses",
    subtitle: "via WhatsApp",
    tagline: "Mulai dalam 5 Langkah",
    steps: [
      { num: "01", title: "Buka WhatsApp", desc: "Android atau iPhone", icon: "📱" },
      { num: "02", title: "Cari Kontak AIDTPHP", desc: "Di daftar kontak grup DTPHP", icon: "🔍" },
      { num: "03", title: "Ketik Pertanyaan", desc: "Bahasa Indonesia jelas", icon: "⌨️" },
      { num: "04", title: "Kirim & Tunggu", desc: "Respon detik pertama", icon: "⚡" },
      { num: "05", title: "Terima Hasil", desc: "Teks atau file PDF", icon: "✅" },
    ],
    color: "#00C9A7",
  },
  {
    id: "03",
    title: "Penggunaan Dasar",
    subtitle: "Komunikasi Natural",
    tagline: "Contoh Percakapan",
    examples: [
      { q: "Produksi padi Sarolangun 2024?", a: "Data per kecamatan dalam tabel" },
      { q: "Generate laporan pdf", a: "PDF siap diunduh" },
      { q: "Analisis trend 5 tahun", a: "Tren naik 12%/tahun" },
    ],
    dos: [
      "Data cabe merah 2024 per kecamatan",
      "Analisis trend padi 5 tahun",
      "Generate laporan pdf statistik",
    ],
    donts: [
      "Show me the data — campur bahasa",
      "Apa itu? — terlalu umum",
    ],
    color: "#FF6B6B",
  },
  {
    id: "04",
    title: "Analisis Data",
    subtitle: "Komoditas & Metode",
    tagline: "3 Kategori Komoditas",
    commodities: [
      { category: "Tanaman Pangan", items: ["Padi", "Jagung", "Kedelai"], color: "#4EC864" },
      { category: "Hortikultura", items: ["Cabe", "Bawang Merah"], color: "#FFB347" },
      { category: "Perkebunan", items: ["Kelapa Sawit"], color: "#9B59B6" },
    ],
    analysis: [
      { type: "Trend", icon: "📈", desc: "Lacak perubahan data" },
      { type: "Banding", icon: "⚖️", desc: "Bandingkan antar wilayah" },
      { type: "Ranking", icon: "🏆", desc: "Identifikasi terbaik" },
    ],
    color: "#4EC8FF",
  },
  {
    id: "05",
    title: "Tips & Solusi",
    subtitle: "Troubleshooting",
    tagline: "Panduan Pemecahan Masalah",
    tips: [
      "Gunakan Bahasa Indonesia lengkap",
      "Sebutkan tahun, komoditas, wilayah",
      "Satu topik per pertanyaan",
      "Verifikasi dengan dokumen asli",
    ],
    problems: [
      { p: "Tidak ada respon", s: "Cek koneksi, restart WA" },
      { p: "Data tidak ditemukan", s: "Periksa ejaan" },
      { p: "PDF tidak download", s: "Minta regenerate" },
      { p: "Respon tidak sesuai", s: "Rephrase lebih spesifik" },
      { p: "Timeout", s: "Pecah jadi lebih kecil" },
    ],
    color: "#FFB347",
  },
];

function ChapterSection({ chapter }: { chapter: typeof bookletChapters[0] }) {
  return (
    <section className="min-h-screen py-24 px-6 md:px-12 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left - Chapter Info */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-block text-xs uppercase tracking-[0.3em] px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: `${chapter.color}20`, color: chapter.color }}
            >
              Bab {chapter.id}
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-3">{chapter.title}</h2>
            <p className="text-lg text-[var(--text-muted)] mb-4">{chapter.tagline}</p>
            <div
              className="h-1 w-20 rounded-full"
              style={{ backgroundColor: chapter.color }}
            />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-[var(--espresso)] rounded-3xl p-8 border border-white/5">
              {chapter.features && (
                <div className="grid grid-cols-2 gap-4">
                  {chapter.features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      className="bg-[var(--background)] rounded-2xl p-5 border border-white/5"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-2xl mb-3 block">{f.icon}</span>
                      <h4 className="font-bold mb-1">{f.title}</h4>
                      <p className="text-sm text-[var(--text-muted)]">{f.desc}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.stats && (
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {chapter.stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      className="text-center p-6 bg-[var(--background)] rounded-2xl border border-white/5"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <p className="text-3xl font-black mb-1" style={{ color: chapter.color }}>{s.value}</p>
                      <p className="text-xs text-[var(--text-muted)]">{s.label}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.steps && (
                <div className="space-y-4">
                  {chapter.steps.map((step, i) => (
                    <motion.div
                      key={step.num}
                      className="flex items-center gap-5 p-4 bg-[var(--background)] rounded-2xl border border-white/5"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ backgroundColor: `${chapter.color}20` }}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-mono opacity-40">{step.num}</span>
                          <h4 className="font-bold">{step.title}</h4>
                        </div>
                        <p className="text-sm text-[var(--text-muted)]">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.examples && (
                <div className="space-y-4">
                  {chapter.examples.map((ex, i) => (
                    <motion.div
                      key={i}
                      className="bg-[var(--background)] rounded-2xl p-5 border border-white/5"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <p className="text-sm mb-2">
                        <span className="text-[var(--accent)] font-medium">Q: </span>
                        {ex.q}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        <span className="text-[var(--gold)] font-medium">A: </span>
                        {ex.a}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.dos && chapter.donts && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <motion.div
                    className="bg-[var(--background)] rounded-2xl p-5 border border-green-500/20"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h4 className="text-sm font-bold text-green-400 mb-3">✓ Disarankan</h4>
                    <ul className="space-y-2">
                      {chapter.dos.map((d, i) => (
                        <li key={i} className="text-sm text-[var(--text-muted)]">• {d}</li>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div
                    className="bg-[var(--background)] rounded-2xl p-5 border border-red-500/20"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <h4 className="text-sm font-bold text-red-400 mb-3">✗ Dihindari</h4>
                    <ul className="space-y-2">
                      {chapter.donts.map((d, i) => (
                        <li key={i} className="text-sm text-[var(--text-muted)]">• {d}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              )}

              {chapter.commodities && (
                <div className="space-y-4">
                  {chapter.commodities.map((c, i) => (
                    <motion.div
                      key={c.category}
                      className="bg-[var(--background)] rounded-2xl p-5 border border-white/5"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                        <h4 className="font-bold">{c.category}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {c.items.map((item, j) => (
                          <span
                            key={j}
                            className="px-3 py-1 rounded-full text-xs"
                            style={{ backgroundColor: `${c.color}20`, color: c.color }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.analysis && (
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {chapter.analysis.map((a, i) => (
                    <motion.div
                      key={a.type}
                      className="bg-[var(--background)] rounded-2xl p-5 border border-white/5 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-3xl mb-2 block">{a.icon}</span>
                      <h4 className="font-bold text-sm mb-1">{a.type}</h4>
                      <p className="text-xs text-[var(--text-muted)]">{a.desc}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {chapter.tips && (
                <div className="bg-[var(--background)] rounded-2xl p-5 border border-white/5">
                  <h4 className="text-sm font-bold mb-3">💡 Tips Komunikasi</h4>
                  <ul className="space-y-2">
                    {chapter.tips.map((t, i) => (
                      <li key={i} className="text-sm text-[var(--text-muted)] flex items-start gap-2">
                        <span className="text-[var(--accent)]">•</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {chapter.problems && (
                <div className="space-y-3">
                  {chapter.problems.map((prob, i) => (
                    <motion.div
                      key={prob.p}
                      className="flex items-center justify-between p-4 bg-[var(--background)] rounded-xl border border-white/5"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="text-sm">{prob.p}</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-400">
                        <span>→</span>
                        <span className="text-sm text-[var(--text-muted)]">{prob.s}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface BookletGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookletGuide({ isOpen, onClose }: BookletGuideProps) {
  const [activeChapter, setActiveChapter] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "auto";
      setActiveChapter(0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToChapter = (index: number) => {
    setActiveChapter(index);
    const container = contentRef.current;
    if (container) {
      const sections = container.querySelectorAll("section");
      if (sections[index]) {
        sections[index].scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleScroll = () => {
    const container = contentRef.current;
    if (!container) return;

    const scrollTop = container.scrollTop;
    const sections = container.querySelectorAll("section");
    const viewportHeight = window.innerHeight;

    for (let i = sections.length - 1; i >= 0; i--) {
      if (scrollTop >= sections[i].offsetTop - viewportHeight / 2) {
        setActiveChapter(i);
        break;
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[var(--background)]">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 rounded-full bg-[var(--espresso)] border border-white/10 flex items-center justify-center group-hover:border-[var(--accent)] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">Kembali ke</p>
              <h1 className="text-lg font-bold">Landing Page</h1>
            </div>
          </button>

          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Panduan</p>
            <h1 className="text-xl font-black">Booklet AIDTPHP</h1>
          </div>

          <div className="w-[120px]" />
        </div>
      </div>

      {/* Chapter Navigation - Fixed Right */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {bookletChapters.map((chapter, index) => (
          <button
            key={chapter.id}
            onClick={() => scrollToChapter(index)}
            className="group relative flex items-center justify-end transition-all duration-300"
          >
            <span
              className={`absolute right-8 text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                activeChapter === index ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 group-hover:opacity-60 group-hover:translate-x-0"
              }`}
              style={{ color: chapter.color }}
            >
              {chapter.id}
            </span>
            <div
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeChapter === index ? "w-4 h-4" : "w-3 h-3 opacity-60 group-hover:opacity-100"
              }`}
              style={{
                backgroundColor: activeChapter === index ? chapter.color : "rgba(255,255,255,0.3)",
                boxShadow: activeChapter === index ? `0 0 20px ${chapter.color}60` : "none"
              }}
            />
          </button>
        ))}
      </div>

      {/* Mobile Chapter Nav - Bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 lg:hidden">
        <div className="flex gap-2 px-4 py-3 bg-[var(--espresso)]/90 backdrop-blur-xl rounded-full border border-white/10">
          {bookletChapters.map((chapter, index) => (
            <button
              key={chapter.id}
              onClick={() => scrollToChapter(index)}
              className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                activeChapter === index ? "text-white" : "text-[var(--text-muted)]"
              }`}
              style={{
                backgroundColor: activeChapter === index ? chapter.color : "transparent"
              }}
            >
              {chapter.id}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        ref={contentRef}
        className="pt-20 min-h-screen overflow-y-auto"
        onScroll={handleScroll}
      >
        {bookletChapters.map((chapter) => (
          <ChapterSection key={chapter.id} chapter={chapter} />
        ))}

        {/* Footer */}
        <footer className="py-12 text-center border-t border-white/5">
          <p className="text-sm text-[var(--text-muted)]">
            AIDTPHP — Dinas Tanaman Pangan, Hortikultura dan Perkebunan Kabupaten Sarolangun
          </p>
          <p className="text-xs text-[var(--text-muted)] opacity-50 mt-2">
            © 2024 All Rights Reserved
          </p>
        </footer>
      </div>

      {/* Chapter Indicator */}
      <div className="fixed bottom-6 right-6 z-40 hidden lg:block">
        <div className="bg-[var(--espresso)]/80 backdrop-blur px-4 py-2 rounded-full border border-white/10">
          <span className="text-sm font-bold">{activeChapter + 1}</span>
          <span className="text-xs text-[var(--text-muted)]"> / {bookletChapters.length}</span>
        </div>
      </div>
    </div>
  );
}
