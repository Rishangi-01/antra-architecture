
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Suspense } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { whyChooseUsContentData } from "@/data";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const features = whyChooseUsContentData.features.map((feature, index) => ({
  id: String(index + 1).padStart(2, "0"),
  title: feature.title,
  description: feature.description,
  image: feature.image,
  position: feature.position,
}));

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-[3.2%] lg:py-24"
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
              {whyChooseUsContentData.heading}
              <br />
              {whyChooseUsContentData.headingMiddle}{" "}
              {whyChooseUsContentData.highlight}
            </h2>

            <motion.a
              href="#why-choose-list"
              aria-label={whyChooseUsContentData.tablistLabel}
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
            {whyChooseUsContentData.description}
          </motion.p>
        </div>

        {/* CAROUSEL */}
        <motion.div
          id="why-choose-list"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
          className="relative mt-14 md:mt-28"
        >
          <Suspense fallback={null}>
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              loop={features.length > 3}
              speed={1000}
              spaceBetween={16}
              slidesPerView={1}
              grabCursor={true}
              watchOverflow={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={{
                prevEl: ".why-prev",
                nextEl: ".why-next",
              }}
              pagination={{
                el: ".why-pagination",
                clickable: true,
              }}
              breakpoints={{
                480: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 16,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 12,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 12,
                },
              }}
              className="why-choose-swiper !overflow-visible"
            >
              {features.map((feature, index) => (
                <SwiperSlide key={index} className="h-auto">
                  <motion.article
                    initial="rest"
                    whileHover="hover"
                    className={`group relative aspect-[1.12/1] min-h-[300px] w-full overflow-hidden bg-[#e9e8df] sm:min-h-[320px] md:aspect-[0.9/1] md:min-h-0 ${feature.position}`}
                  >
                    {/* Background Image */}
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                    <div className="absolute left-0 top-0 z-10 flex min-h-[145px] w-[76%] flex-col justify-center bg-[#CDD0C2] p-5 transition-all duration-500 group-hover:bg-[#d6d9ca] sm:min-h-[158px] sm:p-6 lg:p-6">
                      {/* Number */}
                      <span className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#667361] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        {feature.id} / {String(features.length).padStart(2, "0")}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-bold leading-tight tracking-tight text-[#304332] sm:text-[22px] lg:text-[23px]">
                        {feature.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-4 max-w-[280px] text-[13px] leading-[1.65] text-[#3f4b3d] sm:text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.article>
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>

          
          <div className="mt-9 flex items-center justify-between">

          
            <div className="why-pagination flex items-center gap-2" />

         
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous slide"
                className="why-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#304332]/30 text-[#304332] transition-all duration-300 hover:border-[#304332] hover:bg-[#304332] hover:text-white active:scale-90"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                aria-label="Next slide"
                className="why-next flex h-11 w-11 items-center justify-center rounded-full border border-[#304332]/30 text-[#304332] transition-all duration-300 hover:border-[#304332] hover:bg-[#304332] hover:text-white active:scale-90"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </motion.div>
 
      </div>

      
      <style jsx global>{`
        .why-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #304332;
          opacity: 0.25;
          border-radius: 20px;
          transition: all 0.4s ease;
          cursor: pointer;
        }

        .why-pagination .swiper-pagination-bullet-active {
          width: 28px;
          opacity: 1;
          background: #304332;
        }

        .why-choose-swiper {
          padding-bottom: 5px;
        }
      `}</style>
    </section>
  );
}
