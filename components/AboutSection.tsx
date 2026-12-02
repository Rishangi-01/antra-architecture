
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { aboutContentData } from "@/data";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-white px-5 sm:px-8 lg:px-10 py-12 sm:py-20 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-3 md:grid-cols-[1.8fr_0.9fr] lg:min-h-[480px]">

        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-center bg-[#CDD0C2] px-7 py-14 sm:px-12 md:px-10 lg:px-16 xl:px-24"
        >
        
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 text-sm font-medium tracking-wide text-[#304332] sm:text-base"
          >
            {aboutContentData.badge}
          </motion.span>

        
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-[650px] text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-[#304332] sm:text-5xl lg:text-6xl xl:text-[45px]"
          >
            {aboutContentData.heading} {aboutContentData.highlight}
          </motion.h2>

        
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 max-w-[570px] text-sm leading-7 text-[#3e493d] sm:text-base sm:leading-8"
          >
            {aboutContentData.description}
          </motion.p>

        
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >

            <a
              href={aboutContentData.phoneHref}
              className="group inline-flex min-w-[190px] items-center justify-center gap-3 rounded-full bg-[#304332] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1e3021]"
            >
              <Phone size={17} />
              {aboutContentData.phoneLabel}
            </a>
          </motion.div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 35 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative min-h-[320px] overflow-hidden sm:min-h-[420px] md:min-h-full"
        >
          <Image
            src="/images/davide-cantelli.webp"
            alt={aboutContentData.images.main.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 35vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />

        
          <div className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-black/10" />

        </motion.div>

      </div>
    </section>
  );
}
