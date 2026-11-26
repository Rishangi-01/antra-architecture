
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { insuranceHeroContentData, heroContentData } from "@/data";

const slides = insuranceHeroContentData.slides.map((slide, index) => ({
  id: index + 1,
  image: slide.image,
  title: slide.title.join(" "),
  button: heroContentData.descriptionLines[0],
}));

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

 
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const activeSlide = slides[current];

  return (
    <section id="home" className="relative h-[500px] min-h-[420px] w-full overflow-hidden bg-[#101b29] sm:h-[550px] lg:h-[120vh]">

 
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: "easeInOut" },
            scale: { duration: 6, ease: "linear" },
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${activeSlide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </AnimatePresence>

 
      <div className="absolute inset-0 bg-[#00000038]" />

      {/* Gradient Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/40" /> */}

 
      <div className="relative z-10 flex h-full items-center justify-center px-5 text-center">

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto max-w-5xl"
          >
 
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[48px]">
              {activeSlide.title}
            </h1>

 
            <motion.a
              href="#projects"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="group relative mt-8 inline-flex flex-col items-center gap-3 text-lg font-bold text-white transition-all duration-300 sm:text-xl"
            >
              <span>{activeSlide.button}</span>

              <span className="h-[5px] w-full origin-center bg-white transition-all duration-500 group-hover:w-[120%] group-hover:bg-[#cba15f]" />
            </motion.a>
          </motion.div>
        </AnimatePresence>
      </div>

 
      {/* <button
        onClick={prevSlide}
        aria-label={insuranceHeroContentData.previousLabel}
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:flex lg:left-8"
      >
        <ArrowLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        aria-label={insuranceHeroContentData.nextLabel}
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:flex lg:right-8"
      >
        <ArrowRight size={20} />
      </button> */}

 
      <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={current === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all duration-500 ${
              current === index
                ? "w-9 bg-white"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

 
      <div className="absolute bottom-6 right-6 z-20 hidden text-sm font-medium tracking-widest text-white/80 sm:block lg:right-10">
        <span className="text-white">
          0{current + 1}
        </span>
        <span className="mx-2 text-white/40">/</span>
        0{slides.length}
      </div>
    </section>
  );
}
