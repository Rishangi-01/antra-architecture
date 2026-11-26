
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Star,
} from "lucide-react";
import { testimonialsContentData } from "@/data";

const testimonials = testimonialsContentData.items.slice(0, 4).map((item, index) => ({
  id: item.id,
  rating: testimonialsContentData.ratings[index],
  reviews: testimonialsContentData.reviewCounts[index],
  image: item.image,
  avatar: item.avatar ?? "/images/client-4.webp",
  quote: item.review,
  description: item.description,
  name: item.name,
  role: item.role,
}));

export default function ClientTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeTestimonial = testimonials[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

 
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-[#f5f5f4] px-5 py-16 sm:px-8 sm:py-20 lg:px-[5.5%] lg:py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1450px]">

 
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.85fr_2fr] md:gap-10 lg:gap-12">

 
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-start md:min-h-[120px] md:justify-start md:border-r md:border-[#304332]/15"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#304332]/15 px-3 py-1.5 text-[9px] font-semibold tracking-[0.07em] text-[#304332]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#304332]" />
              {testimonialsContentData.eyebrow}
            </span>
          </motion.div>

 
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="max-w-[700px] text-[35px] font-semibold leading-[1.12] tracking-[-0.055em] text-[#171b18] sm:text-[44px] lg:text-[48px] xl:text-[54px]">
              {testimonialsContentData.heading}{" "}
              <span className="text-[#304332]">
                {testimonialsContentData.highlight}
              </span>
              <br />
              <span className="text-[#304332]">
                {testimonialsContentData.headingSuffix.replace(" Say", "")}
              </span>{" "}
              Say
            </h2>
          </motion.div>
        </div>

 
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:mt-9 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-16">

 
          <div className="relative w-full overflow-hidden rounded-[18px]">

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: 45, scale: 1.025 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -45, scale: 0.98 }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative aspect-[1.17/1] w-full"
              >
                <Image
                  src={activeTestimonial.image}
                  alt={testimonialsContentData.sectionImage.alt}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />

 
                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

          </div>

 
          <div className="flex min-w-0 flex-col">

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -35 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col"
              >

 
                <div className="grid grid-cols-1 gap-5 border-b border-[#304332]/10 pb-7 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-7 lg:gap-10">

 
                  <div className="flex items-center gap-3 sm:gap-2 lg:gap-3">
                    <span className="text-[43px] font-semibold leading-none tracking-[-0.06em] text-[#171b18] sm:text-[40px] lg:text-[46px]">
                      {activeTestimonial.rating}
                    </span>

                    <div className="flex flex-col gap-1">
                      <div className="flex w-fit items-center gap-0.5 rounded-md bg-[#304332] px-2 py-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={11}
                            fill="white"
                            stroke="white"
                          />
                        ))}
                      </div>

                      <span className="text-[10px] font-medium text-[#343a35]">
                        {activeTestimonial.reviews}
                      </span>
                    </div>
                  </div>

 
                  <p className="max-w-[330px] text-[12px] font-semibold leading-[1.5] text-[#171b18] sm:pt-1 lg:text-[13px]">
                    {activeTestimonial.description}
                  </p>

                </div>

 
                <div className="min-h-[150px] pt-7 sm:min-h-[175px] lg:min-h-[185px]">
                  <blockquote className="max-w-[650px] text-[20px] font-medium leading-[1.4] tracking-[-0.035em] text-[#242824] sm:text-[22px] lg:text-[24px]">
                    “{activeTestimonial.quote}”
                  </blockquote>
                </div>


                <div className="mt-5 flex items-center justify-between gap-4">

                  <div className="flex items-center gap-3">
                    <div className="relative h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full bg-[#e0e5dd]">
                      <Image
                        src={activeTestimonial.avatar}
                        alt={activeTestimonial.name}
                        fill
                        sizes="46px"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="text-[14px] font-semibold tracking-tight text-[#171b18] sm:text-[15px]">
                        {activeTestimonial.name}
                      </h3>

                      <p className="mt-0.5 text-[11px] text-[#777e77]">
                        {activeTestimonial.role}
                      </p>
                    </div>
                  </div>


                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevSlide}
                      aria-label={testimonialsContentData.previousLabel}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#304332]/20 text-[#304332] transition-all duration-300 hover:border-[#304332] hover:bg-[#304332] hover:text-white active:scale-90"
                    >
                      <ArrowLeft size={16} />
                    </button>

                    <button
                      onClick={nextSlide}
                      aria-label={testimonialsContentData.nextLabel}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#304332]/20 text-[#304332] transition-all duration-300 hover:border-[#304332] hover:bg-[#304332] hover:text-white active:scale-90"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>


            <div className="mt-7 flex items-center justify-between border-t border-[#304332]/10 pt-4">

              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-[4px] rounded-full transition-all duration-500 ${
                      activeIndex === index
                        ? "w-10 bg-[#304332]"
                        : "w-5 bg-[#304332]/20 hover:bg-[#304332]/50"
                    }`}
                  />
                ))}
              </div>

              <span className="text-[11px] font-semibold tracking-wider text-[#304332]">
                0{activeIndex + 1}{" "}
                <span className="mx-1 text-[#304332]/40">/</span>
                0{testimonials.length}
              </span>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
