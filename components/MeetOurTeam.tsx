
"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { teamContentData } from "@/data";

const teamMembers = teamContentData.members.map((member) => ({
  ...member,
  id: String(member.id).padStart(2, "0"),
}));

export default function MeetOurTeam() {
  const [activeMember, setActiveMember] = useState(0);

  return (
    <section
      id="team"
      className="relative w-full overflow-hidden bg-[#f7f7f6] px-5 py-16 sm:px-8 sm:py-20 lg:px-[5.5%] lg:py-24"
    >
      
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[65%] w-[38%] opacity-[0.14]"
        style={{
          backgroundImage: `
            linear-gradient(#9ca99b 1px, transparent 1px),
            linear-gradient(90deg, #9ca99b 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
          maskImage:
            "linear-gradient(to top right, black, transparent 80%)",
          WebkitMaskImage:
            "linear-gradient(to top right, black, transparent 80%)",
        }}
      />

      
      <div className="pointer-events-none absolute right-10 top-0 hidden h-28 w-52 rotate-45 border-b border-l border-[#304332]/10 lg:block" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

       
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.85fr_2fr] md:gap-10 lg:gap-14">

         
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-start md:min-h-[120px] md:justify-center md:border-r md:border-[#304332]/15"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#304332]/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.08em] text-[#304332]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#304332]" />
              {teamContentData.badge}
            </span>
          </motion.div>

         
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            <h2 className="max-w-[720px] text-[36px] font-semibold leading-[1.12] tracking-[-0.055em] text-[#171b18] sm:text-[46px] lg:text-[48px] xl:text-[54px]">
              {teamContentData.heading.split(" The")[0]}{" "}
              <span className="text-[#304332]">
                {teamContentData.heading.includes("The") ? "The " : ""}{teamContentData.highlight.split(" Our")[0]}
              </span>
              <br className="hidden sm:block" />{" "}
              <span className="text-[#304332]">
                {teamContentData.highlight.includes("Interior") ? "Interior" : ""}
              </span>{" "}
              {teamContentData.highlight.includes("Interior") ? "Designers" : teamContentData.highlight}
            </h2>
          </motion.div>
        </div>

       
        <div className="mt-10 grid grid-cols-1 items-center gap-9 md:mt-6 md:grid-cols-[0.85fr_1.8fr] md:gap-12 lg:grid-cols-[0.85fr_1.8fr] lg:gap-16">

          
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[315px] md:ml-auto md:mr-0 md:max-w-[315px] lg:max-w-[360px]"
          >
            <div className="relative aspect-[0.85/1] w-full overflow-hidden rounded-[18px] bg-[#e4e7e1]">

              <AnimatePresence mode="wait">
                <motion.div
                  key={teamMembers[activeMember].image}
                  initial={{ opacity: 0, scale: 1.04, x: 12 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98, x: -8 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={teamMembers[activeMember].image}
                    alt={teamMembers[activeMember].name}
                    fill
                    priority
                    sizes="(max-width: 768px) 85vw, 360px"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

          
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/15 to-transparent" />

          
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                <span className="font-semibold">
                  {teamMembers[activeMember].id}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/80" />
                <span className="font-medium">
                  {teamMembers[activeMember].name}
                </span>
              </div>
            </div>

          
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[18px] border border-[#304332]/15" />
          </motion.div>

          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="w-full"
          >
            {teamMembers.map((member, index) => {
              const isActive = activeMember === index;

              return (
                <motion.a
                  key={member.id}
                  onMouseEnter={() => setActiveMember(index)}
                  onFocus={() => setActiveMember(index)}
                  variants={{
                    hidden: { opacity: 0, x: 30 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="group cursor-pointer relative grid min-h-[78px] grid-cols-[25px_1fr_30px] items-center gap-2 border-t border-[#304332]/15 py-4 outline-none transition-colors duration-300 last:border-b sm:grid-cols-[26px_1fr_180px_30px] sm:gap-3 lg:min-h-[69px] lg:grid-cols-[27px_1fr_205px_30px]"
                >
          
                  <span
                    className={`absolute inset-0 -z-10 transition-all duration-500 ${
                      isActive
                        ? "bg-[#304332]/[0.045]"
                        : "bg-transparent"
                    }`}
                  />

          
                  <span
                    className={`text-xs font-semibold transition-colors duration-300 ${
                      isActive
                        ? "text-[#304332]"
                        : "text-[#999f99]"
                    }`}
                  >
                    {member.id}
                  </span>

          
                  <h3
                    className={`text-[19px] font-semibold tracking-[-0.045em] transition-all duration-500 sm:text-[22px] lg:text-[25px] ${
                      isActive
                        ? "translate-x-1 text-[#304332]"
                        : "text-[#171b18] group-hover:translate-x-1 group-hover:text-[#304332]"
                    }`}
                  >
                    {member.name}
                  </h3>

          
                  <span className="hidden text-[9px] font-semibold tracking-[-0.02em] text-[#303a32] transition-colors duration-300 sm:block lg:text-[10px]">
                    {member.role}
                  </span>

          
                  <span className="col-start-2 row-start-2 text-[9px] font-semibold tracking-wide text-[#687168] sm:hidden">
                    {member.role}
                  </span>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
