"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

const testimonials = [
  {
    id: 1,
    quote: "AIDTPHP sangat membantu kami dalam mengakses data pertanian. Cukup kirim pesan via WhatsApp, dalam detik sudah dapat respons yang akurat.",
    author: "Dr. Budi Santoso",
    title: "Kepala Dinas DTPHP Sarolangun",
    initials: "BS",
  },
  {
    id: 2,
    quote: "Sebagai penyuluh pertanian, saya bisa mendapatkan data analisis trend dengan cepat. Sangat membantu dalam menyusun rencana kerja.",
    author: "Siti Rahayu",
    title: "Penyuluh Pertanian Lapangan",
    initials: "SR",
  },
  {
    id: 3,
    quote: "Fitur generate PDF sangat praktis untuk membuat laporan. Data yang dihasilkan bisa langsung digunakan untuk rapat.",
    author: "Ahmad Hidayat",
    title: " Keuangan DTPHP",
    initials: "AH",
  },
  {
    id: 4,
    quote: "Petani bisa bertanya langsung via WhatsApp untuk tahu data produksi desanya. Akses informasi nunca lebih mudah.",
    author: "Dewi Lestari",
    title: "Kordinator PPL Kecamatan",
    initials: "DL",
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideInterval = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(slideInterval, 6000);
    return () => clearInterval(interval);
  }, [slideInterval]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const variants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction > 0 ? 1000 : -1000,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction < 0 ? 1000 : -1000,
    }),
  };

  return (
    <section
      id="testimonials"
      className="testimonial-section -mt-[100vh] relative z-10"
    >
      <div className="h-[80vh] relative overflow-hidden">
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl w-full">
            <motion.p
              className="section-label text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Testimoni
            </motion.p>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="testimonial-slide active"
              >
                <div className="testimonial-content">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-10 text-[var(--accent)]/30"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <svg
                      className="w-full h-full"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </motion.div>

                  <p className="testimonial-quote text-[var(--cream)]">
                    &ldquo;{testimonials[currentIndex].quote}&rdquo;
                  </p>

                  <motion.div
                    className="testimonial-author"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="testimonial-author-avatar">
                      {testimonials[currentIndex].initials}
                    </div>
                    <span className="testimonial-author-name">
                      {testimonials[currentIndex].author}
                    </span>
                    <span className="testimonial-author-title">
                      {testimonials[currentIndex].title}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-[var(--accent)] w-8"
                  : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => {
            setDirection(-1);
            setCurrentIndex((prev) =>
              prev === 0 ? testimonials.length - 1 : prev - 1
            );
          }}
          className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"
          aria-label="Previous testimonial"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
          }}
          className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"
          aria-label="Next testimonial"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
