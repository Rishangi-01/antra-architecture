"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { insuranceServicesContentData } from "@/data";

const services = insuranceServicesContentData.items
  .slice(0, 3)
  .map((item, index) => ({
    id: String(index + 1).padStart(2, "0"),
    title: item.title,
    description: item.text,
    image: item.image,
    link: "#contact",
  }));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 55,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-white px-5 sm:px-8 lg:px-10 py-12 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* HEADER */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.9fr_1.5fr] md:items-start">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-start justify-between gap-5"
          >
            <h2 className="max-w-[190px] text-3xl font-bold leading-[1.2] tracking-tight text-[#304332] sm:text-4xl lg:text-[34px]">
              {insuranceServicesContentData.title}
            </h2>

            <motion.a
              href="#services-list"
              aria-label={insuranceServicesContentData.title}
              whileHover={{ scale: 1.12, rotate: 45 }}
              whileTap={{ scale: 0.9 }}
              className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#304332] bg-[#fdfcf4] text-[#304332] transition-colors duration-300 hover:bg-[#304332] hover:text-white"
            >
              <ArrowRight size={20} strokeWidth={1.3} />
            </motion.a>
          </motion.div>

          {/* Right Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base font-medium leading-relaxed text-[#304332] sm:text-lg md:pt-1 lg:text-[18px]"
          >
            {insuranceServicesContentData.description}
          </motion.p>
        </div>

        <motion.div
          id="services-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-14 relative mt-14 md:mt-28"
        >
          {services.map((service, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-7 aspect-[1.45/1] w-full overflow-hidden bg-[#f0f0ed]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/15 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                  {service.id}
                </span>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-[#292929] transition-colors duration-300 group-hover:text-[#92766a] sm:text-xl">
                {service.title}
              </h3>

              <p className="mt-6 max-w-[390px] text-sm font-medium leading-[1.95] text-[#777777] sm:text-[15px]">
                {service.description}
              </p>

              <a
                href={service.link}
                className="group/link mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#9b8176] transition-colors duration-300 hover:text-[#343e32]"
              >
                Learn More
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover/link:translate-x-2"
                />
              </a>

              {/* Bottom Decorative Line */}
              <div className="mt-5 h-[2px] w-0 bg-[#9b8176] transition-all duration-500 group-hover:w-12" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
