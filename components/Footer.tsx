"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { footerContentData, finSecureBrandData } from "@/data";

const iconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
};
const quickLinks = footerContentData.quickLinks;
const usefulLinks = footerContentData.teamLinks;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden bg-[#171716] text-white">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero-interior.webp"
          alt={finSecureBrandData.footerLogoAlt}
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-[#171615]/90" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/40 via-transparent to-black/30" />

      <div className="relative mx-auto max-w-[1600px]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.35fr_0.65fr_0.75fr_1.35fr] lg:gap-8 lg:px-[6.8%] lg:py-[68px] xl:gap-12"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:col-span-1 col-span-2"
          >
            <Link
              href={footerContentData.brandLinkHref}
              aria-label={footerContentData.brandLinkLabel}
              className="group mb-7 inline-flex w-fit items-center"
            >
              <Image
                src={finSecureBrandData.footerLogo}
                alt={finSecureBrandData.footerLogoAlt}
                width={150}
                height={55}
                className="h-auto w-[125px] object-contain transition-transform duration-500 group-hover:scale-105 sm:w-[135px]"
              />
            </Link>

            <p className="max-w-[260px] text-[13px] font-medium leading-[1.55] tracking-[-0.02em] text-white/95">
              {footerContentData.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3">
              {footerContentData.socialLinks.map((social, index) => {
                const Icon = iconMap[social.icon];

                return (
                  <div key={social.name} className="flex items-center gap-2">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="group flex items-center gap-1.5 text-[12px] font-semibold text-white/90 transition-colors duration-300 hover:text-[#fff]"
                    >
                      {Icon && (
                        <Icon
                          size={16}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5"
                        />
                      )}
                    </a>

                    {index !== footerContentData.socialLinks.length - 1 && (
                      <span className="text-[12px] text-white/60"></span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-2 text-[15px] font-semibold text-white">
              {footerContentData.quickLinksHeading}
            </h3>
            <span className="mb-6 block h-[2px] w-[58px] bg-[#fff]" />

            <ul className="flex flex-col gap-[9px]">
              {quickLinks.map((link, index) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-1 text-[13px] font-semibold tracking-[-0.04em] text-white/95 transition-colors duration-300 hover:text-[#fff]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={12}
                      className="translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-2 text-[15px] font-semibold text-white">
              {footerContentData.teamLinksHeading}
            </h3>
            <span className="mb-6 block h-[2px] w-[58px] bg-[#fff]" />

            <ul className="flex flex-col gap-[9px]">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-1 text-[13px] font-semibold tracking-[-0.04em] text-white/95 transition-colors duration-300 hover:text-[#fff]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={12}
                      className="translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:col-span-1 col-span-2"
          >
            <h3 className="mb-2 text-[15px] font-semibold text-white">
              {footerContentData.contactHeading}
            </h3>
            <span className="mb-6 block h-[2px] w-[58px] bg-[#fff]" />
            <a
              href={footerContentData.contactDetails[0].href}
              className="group w-fit text-[16px] font-normal tracking-[-0.045em] text-[#fff] transition-colors duration-300 hover:text-white sm:text-[16px]"
            >
              {footerContentData.contactDetails[0].text}
            </a>

            <a
              href={footerContentData.contactDetails[1].href}
              className="group mt-4 flex w-fit items-center gap-2 text-[16px] font-normal tracking-[-0.045em] text-white transition-colors duration-300 hover:text-[#fff] sm:text-[16px]"
            >
              {footerContentData.contactDetails[1].text}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <a
              href={footerContentData.contactDetails[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex w-fit items-center gap-2 text-[16px] font-normal tracking-[-0.045em] text-white transition-colors duration-300 hover:text-[#fff] sm:text-[16px]"
            >
              <MapPin
                size={22}
                className="mt-0.5 shrink-0 text-[#fff] transition-transform duration-300 group-hover:-translate-y-1"
              />
              <span>{footerContentData.contactDetails[2].text}</span>
            </a>
          </motion.div>
        </motion.div>

        <div className="border-t border-white/15 px-5 py-7 sm:py-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center text-[11px] font-medium tracking-[0.01em] text-white/95 sm:text-[12px]"
          >
            {footerContentData.copyrightPrefix}{" "}
            <span className="font-semibold text-white">
              {footerContentData.copyrightBrand}
            </span>{" "}
            {footerContentData.copyrightDesignedBy}{" "}
            <a
              href={footerContentData.copyrightDesignerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fff] transition-colors duration-300 hover:text-white"
            >
              {footerContentData.copyrightDesigner}
            </a>
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
