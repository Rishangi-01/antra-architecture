
"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, } from "lucide-react";
import { projectsContentData } from "@/data";

const services = projectsContentData.items;

export default function ProjectsSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      duration: 35,
      breakpoints: {
        "(max-width: 767px)": {
          slidesToScroll: 1,
        },
      },
    },
    [
      Autoplay({
        delay: 3500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  return (
    <section
      id="projects"
      className="w-full overflow-hidden bg-[#f1f4f0] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-9">

        <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7 }}
                  className="mb-12 text-center sm:mb-14 lg:mb-16"
                >
                  <h2 className="text-3xl font-bold tracking-tight text-[#222222] sm:text-4xl lg:text-[42px]">
                    {projectsContentData.heading}
                    <span className="ml-2 text-[#9b8176]">{projectsContentData.headingAccent}</span>
                  </h2>
        
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 55 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mx-auto mt-4 h-[3px] bg-[#9b8176]"
                  />
                </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-3 flex touch-pan-y sm:-ml-4 lg:-ml-[22px]">

              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="min-w-0 shrink-0 grow-0 basis-[88%] pl-3 sm:basis-1/2 sm:pl-4 lg:basis-1/3 lg:pl-[22px]"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: (index % 3) * 0.12,
                    }}
                    className="group relative h-[410px] w-full overflow-hidden bg-[#d8ddd5] sm:h-[440px] lg:h-[528px]"
                  >
                    {/* Background Image */}
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      priority={index < 3}
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />

                    {/* Dark Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                    {/* Bottom Content */}
                    <div className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-3 p-6 sm:p-7 lg:p-8">

                      {/* Title */}
                      <div className="max-w-[270px]">

                        <h3 className="text-xl font-semibold leading-[1.4] tracking-tight text-white sm:text-[21px] lg:text-[22px]">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </motion.article>
                </div>
              ))}

            </div>
          </div>

          {/* Previous / Next Controls */}
          <div className="mt-8 flex items-center justify-between">

            {/* Pagination Dots */}
            <div className="flex items-center gap-2.5">
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              <button
                onClick={scrollPrev}
                aria-label={projectsContentData.previousLabel}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#304332]/30 text-[#304332] transition-all duration-300 hover:bg-[#304332] hover:text-white"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                onClick={scrollNext}
                aria-label={projectsContentData.nextLabel}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#304332] text-white transition-all duration-300 hover:bg-[#64765e]"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
