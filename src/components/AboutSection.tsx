"use client";

import { motion } from "motion/react";

const aboutText =
  "AIDTPHP adalah asisten AI internal untuk DTPHP Kabupaten Sarolangun. Akses cepat data pertanian, analisis produksi, dan dokumentasi via WhatsApp dengan teknologi AI.";

export default function AboutSection() {

  return (
    <section
      id="about"
      className="about-section -mt-[100vh]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
        >
          <p className="section-label">Tentang Sistem</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9]">
            AI Assistant untuk
            <br />
            <span className="text-[var(--accent)]"> DTPHP</span>
          </h2>
        </motion.div>

        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        >
          <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-[var(--text-muted)] max-w-4xl">
            {aboutText}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
        >
          <FeatureCard
            number="01"
            title="Chat Natural"
            description="Gunakan Bahasa Indonesia sehari-hari untuk berinteraksi dengan sistem."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            }
          />
          <FeatureCard
            number="02"
            title="Analisis Data"
            description="Produksi, produktivitas, dan trend pertanian tersedia untuk dianalisis."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 20V10M12 20V4M6 20v-6"/>
              </svg>
            }
          />
          <FeatureCard
            number="03"
            title="Generate PDF"
            description="Hasil analisis dapat di-download sebagai laporan profesional."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            }
          />
          <FeatureCard
            number="04"
            title="Akses Dokumen"
            description="Renstra, Renja, LAKIP, dan dokumen resmi lainnya tersedia."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M9 9h6M9 13h4"/>
              </svg>
            }
          />
        </motion.div>

        <motion.div
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <HighlightCard title="Efisiensi" description="Analisis data lebih cepat"/>
          <HighlightCard title="Akurasi" description="Data dari database resmi"/>
          <HighlightCard title="Kemudahan" description="Query tanpa SQL"/>
          <HighlightCard title="Aksesibilitas" description="Via WhatsApp kapan saja"/>
        </motion.div>

        <motion.div
          className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
        >
          <div>
            <p className="section-label">Visi</p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Membangun Pertanian
              <br />
              <span className="text-[var(--accent)]">BERKELANJUTAN</span>
            </h3>
            <p className="text-[var(--text-muted)] leading-relaxed">
              AIDTPHP hadir untuk memudahkan DTPHP dalam mengakses informasi
              dan data pertanian Kabupaten Sarolangun. Dengan teknologi AI, kami
              berkomitmen untuk mendukung keputusan berbasis data dalam pengelolaan
              pertanian.
            </p>
          </div>
          <motion.div
            className="relative aspect-square bg-[var(--espresso)] rounded-2xl overflow-hidden border border-white/5"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  className="text-8xl font-black text-[var(--accent)]/20"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  AI
                </motion.div>
                <p className="text-base tracking-[0.4em] !text-white uppercase !mt-6 !font-bold">
                  OPENCLAW
                </p>
                <p className="text-xs !text-white/70 !mt-3 !max-w-[220px] !leading-relaxed">
                  AI assistant open-source yang berjalan di lokal, terhubung dengan platform AI untuk automasi dan pengelolaan data
                </p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[var(--espresso)]/40 to-[var(--espresso)]/90 !from-transparent !via-[var(--espresso)]/40 !to-[var(--espresso)]/90" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

function FeatureCard({ number, title, description, icon }: FeatureCardProps) {
  return (
    <div className="relative group cursor-pointer">
      <motion.div
        className="absolute -inset-4 bg-[var(--accent)]/5 rounded-2xl transform scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0 }}
        viewport={{ once: true }}
      />
      <div className="relative p-6">
        <span className="text-5xl font-black text-[var(--accent)]/10 absolute top-2 right-4">
          {number}
        </span>
        <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mb-4 text-[var(--accent)]">
          {icon}
        </div>
        <h4 className="text-lg font-bold mb-2 relative z-10">{title}</h4>
        <p className="text-[var(--text-muted)] relative z-10 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

function HighlightCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-[var(--espresso)] rounded-xl p-4 border border-white/5">
      <p className="text-sm font-bold text-[var(--accent)] mb-1">{title}</p>
      <p className="text-xs text-[var(--text-muted)]">{description}</p>
    </div>
  );
}
