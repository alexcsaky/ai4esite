"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { hero } from "@/content/site";

const ease = [0.22, 0.7, 0.25, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-night text-paper"
    >
      {/* hero illustration: the abundant civilisation rising */}
      <Image
        src="/sketches/hero/hero-dark.png"
        alt="An architect's sketch of an abundant future civilisation being built"
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom"
      />
      {/* legibility wash over the dark sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-night/35 to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-6 pt-36 lg:px-10 lg:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="mb-6 flex items-center gap-3 text-sm tracking-wide text-honey"
        >
          <span className="h-px w-10 bg-honey/70" />
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
          className="max-w-[16ch] font-display text-5xl font-semibold tracking-tight text-[#fbf3e2] sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.26 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/85 lg:text-xl"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.42 }}
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <a
            href="#join"
            className="rounded-full bg-terracotta px-7 py-3.5 text-base font-medium text-paper shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5 hover:bg-[#a8572b]"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#field"
            className="text-base text-paper/80 underline-offset-4 transition-colors hover:text-paper hover:underline"
          >
            {hero.secondaryCta} ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
