
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { insuranceServicesContentData } from "@/data";

const services = insuranceServicesContentData.items.slice(0, 3).map((item, index) => ({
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
      className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px]">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-14 lg:mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#222222] sm:text-4xl lg:text-[42px]">
            {insuranceServicesContentData.title}
            <span className="ml-2 text-[#9b8176]">{insuranceServicesContentData.highlight || "."}</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 55 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-[3px] bg-[#9b8176]"
          />
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-14"
        >
          {services.map((service, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              className="group flex flex-col items-center text-center"
            >
              {/* Image */}
              <div className="relative mb-7 aspect-[1.45/1] w-full overflow-hidden bg-[#f0f0ed]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                {/* Image Number */}
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/15 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                  {service.id}
                </span>
              </div>

              {/* Service Title */}
              <h3 className="text-lg font-bold tracking-tight text-[#292929] transition-colors duration-300 group-hover:text-[#92766a] sm:text-xl">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-6 max-w-[390px] text-sm font-medium leading-[1.95] text-[#777777] sm:text-[15px]">
                {service.description}
              </p>

              {/* Learn More */}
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
