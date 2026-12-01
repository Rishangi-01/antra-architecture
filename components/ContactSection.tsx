
"use client";

import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { contactContentData } from "@/data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  
    console.log("Contact Form Data:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#f5f5f4] px-5 py-16 sm:px-8 sm:py-20 lg:px-[4.7%] lg:py-24"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[2.15fr_1fr] lg:gap-16 xl:gap-20">

   
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="w-full"
        >
   
          <h2 className="text-[27px] font-bold leading-tight tracking-[-0.04em] text-[#171b18] sm:text-[30px] lg:text-[29px]">
            {contactContentData.formHeading} {contactContentData.formHighlight}
          </h2>

   
          <p className="mt-5 max-w-[680px] text-[13px] leading-[1.8] tracking-[0.01em] text-[#535c55] sm:text-[13.5px]">
            {contactContentData.description}
          </p>

   
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-[15px]"
          >
   
            <motion.div
              variants={fadeUp}
              className="group"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={contactContentData.fields.firstName.placeholder + "*"}
                required
                className="h-[45px] w-full border border-transparent bg-white px-4 text-[12px] text-[#304332] outline-none transition-all duration-300 placeholder:text-[#304332] hover:border-[#304332]/20 focus:border-[#304332] focus:bg-[#304332]/[0.025] focus:ring-2 focus:ring-[#304332]/10"
              />
            </motion.div>

   
            <motion.div variants={fadeUp}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={contactContentData.fields.email.placeholder + "*"}
                required
                className="h-[45px] w-full border border-transparent bg-white px-4 text-[12px] text-[#304332] outline-none transition-all duration-300 placeholder:text-[#304332] hover:border-[#304332]/20 focus:border-[#304332] focus:bg-[#304332]/[0.025] focus:ring-2 focus:ring-[#304332]/10"
              />
            </motion.div>

   
            <motion.div variants={fadeUp}>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder={contactContentData.fields.subject.placeholder + "*"}
                required
                className="h-[45px] w-full border border-transparent bg-white px-4 text-[12px] text-[#304332] outline-none transition-all duration-300 placeholder:text-[#304332] hover:border-[#304332]/20 focus:border-[#304332] focus:bg-[#304332]/[0.025] focus:ring-2 focus:ring-[#304332]/10"
              />
            </motion.div>

   
            <motion.div variants={fadeUp}>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={contactContentData.fields.message.placeholder + "*"}
                required
                rows={5}
                className="min-h-[96px] w-full resize-y border border-transparent bg-white px-4 py-4 text-[12px] text-[#304332] outline-none transition-all duration-300 placeholder:text-[#304332] hover:border-[#304332]/20 focus:border-[#304332] focus:bg-[#304332]/[0.025] focus:ring-2 focus:ring-[#304332]/10"
              />
            </motion.div>

   
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex h-[45px] w-full items-center justify-center overflow-hidden bg-[#304332] text-[11px] font-bold tracking-[0.06em] text-white transition-colors duration-500 hover:bg-[#405943]"
            >
              <span className="relative z-10 flex items-center gap-2">
                {submitted ? contactContentData.submittedLabel : contactContentData.submitLabel}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </motion.button>

            {submitted && (
              <p
                role="status"
                className="text-sm font-medium text-[#304332]"
              >
                {contactContentData.successMessage}
              </p>
            )}
          </form>
        </motion.div>

   
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.15 }}
          className="w-full"
        >
   
          <div>
            <h2 className="text-[25px] font-bold tracking-[-0.035em] text-[#171b18] sm:text-[27px]">
              {contactContentData.eyebrow}
            </h2>

            <p className="mt-5 max-w-[340px] text-[13px] leading-[1.8] text-[#535c55]">
              <MapPin size={15} strokeWidth={1.7} className="inline-block" />
              <span className="ml-3">                                                                                                        
                {contactContentData.details[0].value}
              </span>
            </p>

   
            <a
              href={contactContentData.details[2].href}
              className="group mt-4 flex w-fit items-center gap-3 text-[13px] text-[#304332] transition-colors duration-300 hover:text-[#718674]"
            >
              <Mail
                size={15}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <span>{contactContentData.details[2].value}</span>
            </a>

   
            <a
              href={contactContentData.details[1].href}
              className="group mt-3 flex w-fit items-center gap-3 text-[13px] text-[#304332] transition-colors duration-300 hover:text-[#718674]"
            >
              <Phone
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
              <span>{contactContentData.details[1].value}</span>
            </a>
          </div>

   
          <div className="mt-8">
            <h2 className="mb-5 text-[25px] font-bold tracking-[-0.035em] text-[#171b18] sm:text-[27px]">
              {contactContentData.mapTitle}
            </h2>

            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="group relative h-[210px] w-full max-w-[420px] overflow-hidden bg-[#304332]/10 sm:h-[230px] lg:h-[210px]"
            >
              <iframe
                title="Our location on Google Maps"
                src={contactContentData.details[0].href}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale transition-all duration-700 group-hover:grayscale-0"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
