"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.77, 0, 0.175, 1] }}
    >
      <Link href="#" className="navbar-logo">
        AI<span>DT</span>PHP
      </Link>
      <Link
        href="/panduan"
        className="w-12 h-12 rounded-full bg-[var(--espresso)] border border-white/10 flex items-center justify-center hover:border-[var(--accent)] transition-colors"
        aria-label="Buka Panduan Booklet"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </Link>
    </motion.nav>
  );
}
