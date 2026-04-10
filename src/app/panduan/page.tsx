"use client";

import { motion } from "motion/react";
import Link from "next/link";

const bookletChapters = [
  {
    id: "01",
    title: "Pendahuluan",
    tagline: "Kenali Sistem AIDTPHP",
    features: [
      { icon: "💬", title: "Chat Natural", desc: "Gunakan Bahasa Indonesia sehari-hari untuk berinteraksi dengan sistem" },
      { icon: "📊", title: "Analisis Data", desc: "Produksi, produktivitas, dan trend pertanian tersedia untuk dianalisis" },
      { icon: "📄", title: "Generate PDF", desc: "Hasil analisis dapat didownload sebagai laporan profesional" },
      { icon: "📁", title: "Akses Dokumen", desc: "Renstra, Renja, LAKIP, dan dokumen resmi lainnya tersedia" },
    ],
    stats: [
      { value: "24/7", label: "Aksesibilitas", desc: "Via WhatsApp kapan saja" },
      { value: "<3s", label: "Respon", desc: "Detik pertama" },
      { value: "100%", label: "Akurasi", desc: "Data dari database resmi" },
    ],
    color: "#4EC864",
  },
  {
    id: "02",
    title: "Cara Akses",
    tagline: "via WhatsApp dalam 5 Langkah",
    steps: [
      { num: "01", title: "Buka WhatsApp", desc: "Di smartphone Android atau iPhone", icon: "📱" },
      { num: "02", title: "Cari Kontak AIDTPHP", desc: "Di daftar kontak atau grup DTPHP", icon: "🔍" },
      { num: "03", title: "Ketik Pertanyaan", desc: "Gunakan Bahasa Indonesia yang jelas", icon: "⌨️" },
      { num: "04", title: "Kirim & Tunggu Respon", desc: "Respon diterima dalam hitungan detik", icon: "⚡" },
      { num: "05", title: "Terima Hasil", desc: "Berupa teks penjelasan atau file PDF", icon: "✅" },
    ],
    color: "#00C9A7",
  },
  {
    id: "03",
    title: "Penggunaan Dasar",
    tagline: "Komunikasi Natural dengan AI",
    examples: [
      { q: "Produksi padi Sarolangun 2024?", a: "Data per kecamatan dalam format tabel dan grafik" },
      { q: "Generate laporan pdf", a: "PDF siap didownload dalam hitungan detik" },
      { q: "Analisis trend 5 tahun", a: "Tren naik 12%/tahun dengan visualisasi" },
    ],
    dos: [
      "\"Data cabe merah 2024 per kecamatan\"",
      "\"Analisis trend padi 5 tahun terakhir\"",
      "\"Generate laporan pdf statistik hortikultura\"",
    ],
    donts: [
      "\"Show me the data\" — campur bahasa Inggris",
      "\"Apa itu?\" — terlalu umum dan tidak spesifik",
    ],
    color: "#FF6B6B",
  },
  {
    id: "04",
    title: "Analisis Data",
    tagline: "Komoditas & Metode Analisis",
    commodities: [
      { category: "Tanaman Pangan", items: ["Padi", "Jagung", "Kedelai"], data: "Panen, Produksi, Produktivitas", color: "#4EC864" },
      { category: "Hortikultura", items: ["Cabe", "Bawang Merah"], data: "Panen, Produksi, Produktivitas", color: "#FFB347" },
      { category: "Perkebunan", items: ["Kelapa Sawit"], data: "Areal, Produksi, Produktivitas", color: "#9B59B6" },
    ],
    analysis: [
      { type: "Trend", icon: "📈", desc: "Lacak perubahan data dalam periode waktu" },
      { type: "Perbandingan", icon: "⚖️", desc: "Bandingkan antar kecamatan atau tahun" },
      { type: "Ranking", icon: "🏆", desc: "Identifikasi kecamatan terbaik" },
    ],
    color: "#4EC8FF",
  },
  {
    id: "05",
    title: "Tips & Solusi",
    tagline: "Troubleshooting & Kontak Bantuan",
    tips: [
      "Gunakan Bahasa Indonesia lengkap",
      "Sebutkan tahun, komoditas, dan wilayah secara spesifik",
      "Satu topik per pertanyaan agar hasil lebih akurat",
      "Verifikasi hasil dengan dokumen asli",
    ],
    problems: [
      { p: "Tidak ada respon", s: "Cek koneksi internet, restart WhatsApp" },
      { p: "Data tidak ditemukan", s: "Periksa ejaan, gunakan nama resmi" },
      { p: "PDF tidak download", s: "Minta regenerate PDF dengan perintah baru" },
      { p: "Respon tidak sesuai", s: "Rephrase pertanyaan lebih spesifik" },
      { p: "Timeout", s: "Pecah pertanyaan jadi bagian lebih kecil" },
    ],
    color: "#FFB347",
  },
];

function ChapterCard({ chapter }: { chapter: typeof bookletChapters[0] }) {
  return (
    <section className="!py-8 !md:py-12">
      <div className="!max-w-5xl !mx-auto !px-6 !md:px-10">
        {/* Chapter Header Card */}
        <motion.div
          className="!bg-[var(--espresso)] !rounded-2xl !p-8 !md:p-10 !mb-8 !border !border-white/5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="!flex !items-start !justify-between !mb-6">
            <div>
              <span
                className="!inline-block !text-xs !uppercase !tracking-widest !px-4 !py-1.5 !rounded-full !mb-4 !font-semibold"
                style={{ backgroundColor: `${chapter.color}15`, color: chapter.color }}
              >
                Bab {chapter.id}
              </span>
              <h2 className="!text-3xl !md:text-4xl !font-black !mb-2">{chapter.title}</h2>
              <p className="!text-base !text-[var(--text-muted)]">{chapter.tagline}</p>
            </div>
            <div
              className="!w-16 !h-16 !rounded-2xl !flex !items-center !justify-center !text-3xl"
              style={{ backgroundColor: `${chapter.color}15` }}
            >
              <span style={{ filter: 'drop-shadow(0 0 8px ' + chapter.color + '40)' }}>{chapter.features?.[0]?.icon || chapter.steps?.[0]?.icon || chapter.examples?.[0]?.icon || "📋"}</span>
            </div>
          </div>
          <div className="!h-1 !w-24 !rounded-full" style={{ backgroundColor: chapter.color }} />
        </motion.div>

        {/* Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Features Grid */}
          {chapter.features && (
            <div className="!grid !grid-cols-1 !sm:grid-cols-2 !gap-4 !mb-6">
              {chapter.features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="!bg-[var(--espresso)] !rounded-xl !p-6 !border !border-white/5 hover:!border-white/10 !transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="!flex !items-start !gap-4">
                    <div
                      className="!w-12 !h-12 !rounded-xl !flex !items-center !justify-center !text-2xl !flex-shrink-0"
                      style={{ backgroundColor: `${chapter.color}15` }}
                    >
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="!font-bold !text-base !mb-1">{f.title}</h4>
                      <p className="!text-sm !text-[var(--text-muted)] !leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Stats */}
          {chapter.stats && (
            <div className="!grid !grid-cols-3 !gap-4 !mb-6">
              {chapter.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="!bg-[var(--espresso)] !rounded-xl !p-6 !text-center !border !border-white/5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <p className="!text-3xl !md:text-4xl !font-black !mb-1" style={{ color: chapter.color }}>{s.value}</p>
                  <p className="!text-sm !font-semibold !mb-1">{s.label}</p>
                  <p className="!text-xs !text-[var(--text-muted)]">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Steps */}
          {chapter.steps && (
            <div className="!bg-[var(--espresso)] !rounded-xl !p-6 !mb-6 !border !border-white/5">
              <h3 className="!text-sm !font-bold !uppercase !tracking-wider !text-[var(--text-muted)] !mb-4">Langkah-langkah</h3>
              <div className="!space-y-3">
                {chapter.steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    className="!flex !items-center !gap-4 !p-4 !bg-[var(--background)] !rounded-lg"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div
                      className="!w-11 !h-11 !rounded-lg !flex !items-center !justify-center !text-xl !flex-shrink-0"
                      style={{ backgroundColor: `${chapter.color}20` }}
                    >
                      {step.icon}
                    </div>
                    <div className="!flex-1 !min-w-0">
                      <div className="!flex !items-center !gap-2 !mb-0.5">
                        <span className="!text-xs !font-mono !opacity-30">{step.num}</span>
                        <h4 className="!font-semibold !text-sm !md:!text-base">{step.title}</h4>
                      </div>
                      <p className="!text-xs !md:!text-sm !text-[var(--text-muted)] !truncate">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Examples */}
          {chapter.examples && (
            <div className="!bg-[var(--espresso)] !rounded-xl !p-6 !mb-6 !border !border-white/5">
              <h3 className="!text-sm !font-bold !uppercase !tracking-wider !text-[var(--text-muted)] !mb-4">Contoh Percakapan</h3>
              <div className="!space-y-3">
                {chapter.examples.map((ex, i) => (
                  <motion.div
                    key={i}
                    className="!p-4 !bg-[var(--background)] !rounded-lg"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <p className="!text-sm !mb-2">
                      <span className="!text-[var(--accent)] !font-semibold">Q: </span>
                      <span>{ex.q}</span>
                    </p>
                    <p className="!text-sm !text-[var(--text-muted)]">
                      <span className="!text-[var(--gold)] !font-semibold">A: </span>
                      <span>{ex.a}</span>
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Dos & Donts */}
          {chapter.dos && chapter.donts && (
            <div className="!grid !grid-cols-1 !md:grid-cols-2 !gap-4 !mb-6">
              <motion.div
                className="!bg-[var(--espresso)] !rounded-xl !p-6 !border !border-green-500/20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <h4 className="!text-sm !font-bold !text-green-400 !mb-4 !flex !items-center !gap-2">
                  <span className="!w-6 !h-6 !rounded !bg-green-500/20 !flex !items-center !justify-center !text-xs">✓</span>
                  Disarankan
                </h4>
                <ul className="!space-y-2">
                  {chapter.dos.map((d, i) => (
                    <li key={i} className="!text-sm !text-[var(--text-muted)] !flex !items-start !gap-2">
                      <span className="!text-green-400/50 !mt-1">•</span> <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                className="!bg-[var(--espresso)] !rounded-xl !p-6 !border !border-red-500/20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
              >
                <h4 className="!text-sm !font-bold !text-red-400 !mb-4 !flex !items-center !gap-2">
                  <span className="!w-6 !h-6 !rounded !bg-red-500/20 !flex !items-center !justify-center !text-xs">✗</span>
                  Dihindari
                </h4>
                <ul className="!space-y-2">
                  {chapter.donts.map((d, i) => (
                    <li key={i} className="!text-sm !text-[var(--text-muted)] !flex !items-start !gap-2">
                      <span className="!text-red-400/50 !mt-1">•</span> <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          )}

          {/* Commodities */}
          {chapter.commodities && (
            <div className="!bg-[var(--espresso)] !rounded-xl !p-6 !mb-6 !border !border-white/5">
              <h3 className="!text-sm !font-bold !uppercase !tracking-wider !text-[var(--text-muted)] !mb-4">Komoditas</h3>
              <div className="!space-y-4">
                {chapter.commodities.map((c, i) => (
                  <motion.div
                    key={c.category}
                    className="!p-4 !bg-[var(--background)] !rounded-lg"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="!flex !items-center !gap-3 !mb-3">
                      <div className="!w-3 !h-3 !rounded-full" style={{ backgroundColor: c.color }} />
                      <h4 className="!font-bold !text-base">{c.category}</h4>
                      <span className="!text-xs !text-[var(--text-muted)] !ml-auto">{c.data}</span>
                    </div>
                    <div className="!flex !flex-wrap !gap-2">
                      {c.items.map((item, j) => (
                        <span
                          key={j}
                          className="!px-3 !py-1 !rounded-lg !text-sm !font-medium"
                          style={{ backgroundColor: `${c.color}15`, color: c.color }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Analysis */}
          {chapter.analysis && (
            <div className="!grid !grid-cols-3 !gap-4 !mb-6">
              {chapter.analysis.map((a, i) => (
                <motion.div
                  key={a.type}
                  className="!bg-[var(--espresso)] !rounded-xl !p-5 !text-center !border !border-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="!text-3xl !mb-2 !block">{a.icon}</span>
                  <h4 className="!font-bold !text-sm !mb-1">{a.type}</h4>
                  <p className="!text-xs !text-[var(--text-muted)] !leading-relaxed">{a.desc}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Tips */}
          {chapter.tips && (
            <div className="!bg-[var(--espresso)] !rounded-xl !p-6 !mb-6 !border !border-white/5">
              <h3 className="!text-sm !font-bold !uppercase !tracking-wider !text-[var(--text-muted)] !mb-4 !flex !items-center !gap-2">
                <span>💡</span> Tips Komunikasi
              </h3>
              <ul className="!space-y-2">
                {chapter.tips.map((t, i) => (
                  <li key={i} className="!text-sm !text-[var(--text-muted)] !flex !items-start !gap-2">
                    <span className="!text-[var(--accent)] !mt-0.5">•</span> <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problems */}
          {chapter.problems && (
            <div className="!bg-[var(--espresso)] !rounded-xl !p-6 !border !border-white/5">
              <h3 className="!text-sm !font-bold !uppercase !tracking-wider !text-[var(--text-muted)] !mb-4">Troubleshooting</h3>
              <div className="!space-y-2">
                {chapter.problems.map((prob, i) => (
                  <motion.div
                    key={prob.p}
                    className="!flex !items-center !justify-between !p-4 !bg-[var(--background)] !rounded-lg"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="!flex !items-center !gap-3">
                      <div className="!w-2 !h-2 !rounded-full !bg-red-400" />
                      <span className="!text-sm !font-medium">{prob.p}</span>
                    </div>
                    <div className="!flex !items-center !gap-2 !text-green-400">
                      <span className="!text-xs">→</span>
                      <span className="!text-sm !text-[var(--text-muted)]">{prob.s}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default function PanduanPage() {
  return (
    <div className="!min-h-screen !bg-[var(--background)]">
      {/* Header */}
      <header className="!fixed !top-0 !left-0 !right-0 !z-50 !bg-[var(--background)]/95 !backdrop-blur-xl !border-b !border-white/5">
        <div className="!max-w-5xl !mx-auto !px-6 !md:px-10 !py-4 !flex !items-center !justify-between">
          <Link href="/" className="!flex !items-center !gap-3 !group">
            <div className="!w-10 !h-10 !rounded-xl !bg-[var(--espresso)] !border !border-white/8 !flex !items-center !justify-center !group-hover:!border-[var(--accent)] !transition-colors">
              <svg className="!w-4 !h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <div>
              <p className="!text-xs !text-[var(--text-muted)]">Kembali ke</p>
              <h1 className="!text-sm !font-bold">Landing Page</h1>
            </div>
          </Link>

          <div className="!text-center">
            <p className="!text-xs !uppercase !tracking-widest !text-[var(--accent)]">Panduan</p>
            <h1 className="!text-base !font-black">Booklet AIDTPHP</h1>
          </div>

          <div className="!w-[100px]" />
        </div>
      </header>

      {/* Content */}
      <main className="!pt-20">
        {bookletChapters.map((chapter, index) => (
          <div key={chapter.id}>
            {index > 0 && (
              <div className="!max-w-5xl !mx-auto !px-6 !md:px-10">
                <div className="!h-px !bg-gradient-to-r !from-transparent !via-white/10 !to-transparent !my-2" />
              </div>
            )}
            <ChapterCard chapter={chapter} />
          </div>
        ))}

        {/* Footer */}
        <footer className="!py-16 !text-center !border-t !border-white/5">
          <p className="!text-sm !text-[var(--text-muted)]">
            AIDTPHP — Dinas Tanaman Pangan, Hortikultura dan Perkebunan Kabupaten Sarolangun
          </p>
          <p className="!text-xs !text-[var(--text-muted)] !opacity-50 !mt-2">
            © 2024 All Rights Reserved
          </p>
        </footer>
      </main>
    </div>
  );
}
