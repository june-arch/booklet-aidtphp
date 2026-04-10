"use client";

import { motion } from "motion/react";

const bentoCards = [
  {
    id: 1,
    title: "Tanaman Pangan",
    subtitle: "Padi, Jagung",
    description: "Data panen, produksi, dan produktivitas per kecamatan",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 64 64" fill="none">
        <path d="M32 8c-2 0-4 8-4 16s2 12 4 12 4-4 4-12-2-16-4-16z" fill="currentColor" opacity="0.6"/>
        <path d="M28 36h8v20h-8z" fill="currentColor"/>
        <path d="M20 44c0-4 6-8 12-8s12 4 12 8" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M16 48c0-6 8-10 16-10s16 4 16 10" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M12 52c0-6 10-10 20-10s20 4 20 10" stroke="currentColor" strokeWidth="3" fill="none"/>
      </svg>
    ),
    span: "col-span-2",
    gradient: "from-[var(--accent)]/20 to-transparent",
  },
  {
    id: 2,
    title: "Hortikultura",
    subtitle: "Cabe, Bawang Merah",
    description: "Analisis perkembangan hortikultura",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="48" rx="12" ry="6" fill="currentColor" opacity="0.3"/>
        <path d="M32 12c-8 0-14 16-14 28 0 8 6 14 14 14s14-6 14-14c0-12-6-28-14-28z" fill="currentColor" opacity="0.6"/>
        <path d="M32 4v8" stroke="currentColor" strokeWidth="3"/>
        <path d="M28 6c2-2 6-2 8 0" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
    ),
    span: "",
    gradient: "from-[var(--gold)]/20 to-transparent",
  },
  {
    id: 3,
    title: "Perkebunan",
    subtitle: "Kelapa Sawit",
    description: "Data areal, produksi, produktivitas",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 64 64" fill="none">
        <path d="M32 56V32" stroke="currentColor" strokeWidth="4"/>
        <path d="M32 32c-12-4-20-12-20-20 8 0 16 8 20 20z" fill="currentColor" opacity="0.7"/>
        <path d="M32 32c12-4 20-12 20-20-8 0-16 8-20 20z" fill="currentColor" opacity="0.7"/>
        <path d="M32 24c-6-8-10-16-10-20 6 4 10 12 10 20z" fill="currentColor" opacity="0.5"/>
        <path d="M32 24c6-8 10-16 10-20-6 4-10 12-10 20z" fill="currentColor" opacity="0.5"/>
        <ellipse cx="32" cy="58" rx="8" ry="3" fill="currentColor" opacity="0.3"/>
      </svg>
    ),
    span: "",
    gradient: "from-[var(--accent)]/10 to-transparent",
  },
  // {
  //   id: 4,
  //   title: "Trend & Perbandingan",
  //   subtitle: "Analisis Komprehensif",
  //   description: "Tracking trend 5 tahun, ranking kecamatan",
  //   icon: (
  //     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  //     </svg>
  //   ),
  //   span: "col-span-2",
  //   gradient: "from-[var(--gold)]/10 to-transparent",
  // },
];

export default function BentoCards() {
  return (
    <section
      id="features"
      className="relative py-32 px-8 md:px-16 lg:px-24 -mt-[100vh] relative z-10 bg-[var(--background)]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
        >
          <p className="section-label">Komoditas</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9]">
            Data
            <br />
            <span className="text-[var(--accent)]">Pertanian</span>
          </h2>
        </motion.div>

        <div className="bento-grid">
          {bentoCards.map((card, index) => (
            <motion.div
              key={card.id}
              className={`bento-card ${card.span} group`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.77, 0, 0.175, 1],
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-100 transition-opacity duration-500`}
              />
              <div className="bento-card-icon">{card.icon}</div>
              <div className="bento-card-content">
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm opacity-70">{card.description}</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-100 transition-opacity duration-500">
                <div className="text-center p-6">
                  <p className="text-sm text-[var(--accent)] uppercase tracking-widest mb-2 !mt-4">
                    {card.subtitle}
                  </p>
                  <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Dokumen Resmi DTPHP</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "LPPD", desc: "Laporan Pertanggungjawaban Akhir Tahun" },
              { title: "LAKIP", desc: "Laporan Kinerja Instansi Pemerintah" },
              { title: "Renstra", desc: "Rencana Strategis 5 Tahunan" },
              { title: "Statistik DTPHP", desc: "Data & Statistik Pertanian" },
              { title: "Evaluasi_Renja", desc: "Evaluasi Rencana Kerja" },
              { title: "LKPJ", desc: "Laporan Keterangan Pertanggungjawaban" },
              { title: "RENJA", desc: "Rencana Kerja Tahunan" },
              { title: "RKA", desc: "Rencana Kegiatan dan Anggaran" },
            ].map((doc, i) => (
              <motion.div
                key={doc.title}
                className="bg-[var(--espresso)] border border-white/5 rounded-2xl !p-6 hover:border-[var(--accent)] transition-colors group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mb-4 text-[var(--accent)] group-hover:bg-[var(--accent)]/20 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-base mb-2">{doc.title}</h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{doc.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
