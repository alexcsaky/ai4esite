"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { hero } from "@/content/site";

const ease = [0.22, 0.7, 0.25, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-paper"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-10 lg:pt-24">
        {/* Text column */}
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className="mb-6 flex items-center gap-3 text-sm tracking-wide text-terracotta"
          >
            <span className="h-px w-10 bg-terracotta/60" />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.12 }}
            className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.26 }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href="#join"
              className="rounded-full bg-terracotta px-7 py-3.5 text-base font-medium text-paper transition-transform hover:-translate-y-0.5 hover:bg-[#a8572b]"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#field"
              className="text-base text-ink/70 underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {hero.secondaryCta} ↓
            </a>
          </motion.div>
        </div>

        {/* Illustration column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <Image
            src="/sketches/hero/hero-light.png"
            alt="An architect's sketch of an abundant future civilisation being built"
            width={1024}
            height={1536}
            priority
            quality={95}
            sizes="(max-width: 1024px) 80vw, 620px"
            className="h-auto w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
