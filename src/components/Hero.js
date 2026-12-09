
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Play,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Creative",
    second: "Production",
    detail: "Embroidery · Vector · Patches",
    href: "/services/creative-production",
    image:
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1200&q=90",
    position: "center 48%",
  },
  {
    number: "02",
    title: "Web &",
    second: "Development",
    detail: "Web Apps · Software · UI/UX",
    href: "/services/web-development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=90",
    position: "center 50%",
  },
  {
    number: "03",
    title: "Digital",
    second: "Growth",
    detail: "SEO · Branding · Strategy",
    href: "/services/digital-growth",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=90",
    position: "center 52%",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-ink)] transition-colors duration-300"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[17%] top-[16%] h-[650px] w-[650px] rounded-full border border-[var(--theme-decor)]/40" />

        <div className="absolute -bottom-[310px] left-[46%] h-[570px] w-[570px] rounded-full bg-[var(--theme-bg-alt)]" />

        <div className="absolute left-[58%] top-0 hidden h-full w-px bg-[var(--theme-border)] lg:block" />

        <div className="absolute left-[83%] top-0 hidden h-full w-px bg-[var(--theme-border)] lg:block" />

        <div className="absolute left-0 top-[34%] hidden h-px w-[5%] bg-[var(--theme-border-strong)] lg:block" />
      </div>

      {/* MAIN HERO CONTENT */}
      <div className="relative mx-auto max-w-[1700px]">
        <div className="grid grid-cols-1 items-center gap-10 px-6 pb-12 pt-12 sm:px-10 lg:min-h-[570px] lg:grid-cols-[0.78fr_1.5fr] lg:gap-5 lg:px-10 lg:py-10 xl:min-h-[620px] xl:grid-cols-[0.82fr_1.55fr] xl:px-12">

          {/* LEFT SIDE: TYPOGRAPHY */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-30"
          >
            <div className="mb-7 flex flex-wrap items-center gap-2 text-[8px] font-semibold tracking-[1.2px] text-[var(--theme-muted)] sm:text-[9px]">
              <span className="mr-1 h-px w-5 bg-[var(--theme-accent)]" />
              CREATIVE STUDIO
              <span className="h-[3px] w-[3px] rounded-full bg-[var(--theme-accent)]" />
              DIGITAL ENGINEERING
              <span className="h-[3px] w-[3px] rounded-full bg-[var(--theme-accent)]" />
              BUSINESS GROWTH
            </div>

            <h1 className="font-serif text-[clamp(76px,8.5vw,126px)] font-normal leading-[0.77] tracking-[-0.075em] text-[var(--theme-ink)]">
              Ideas.
              <br />
              Craft.
              <br />
              <span className="text-[var(--theme-accent)]">
                Impact.
              </span>
            </h1>

            <p className="mt-8 max-w-[330px] text-[12px] leading-[1.8] text-[var(--theme-muted)] sm:text-[13px]">
              Alloy Creative Co. is a creative and technology studio,
              turning bold ideas into extraordinary digital experiences.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--theme-accent)] text-[var(--theme-accent-contrast)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--theme-dark)] group-hover:text-white">
                  <Play size={14} fill="currentColor" />
                </span>

                <span className="text-[11px] font-semibold">
                  Explore Our Work
                </span>

                <span className="h-px w-8 bg-[var(--theme-accent)] transition-all duration-300 group-hover:w-14" />
              </Link>
            </div>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-[10px] text-[var(--theme-muted)] transition-colors hover:text-[var(--theme-accent)]"
            >
              Discover our approach
              <ArrowUpRight size={13} />
            </Link>
          </motion.div>

          {/* RIGHT SIDE: EDITORIAL IMAGE COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative isolate mx-auto h-[460px] w-full max-w-[760px] sm:h-[540px] lg:h-[510px] lg:max-w-none xl:h-[560px]"
          >
            {/* CIRCULAR BACKDROP */}
            <div className="absolute left-[7%] top-[8%] z-0 aspect-square w-[57%] rounded-full bg-[var(--theme-surface-dark)] shadow-[0_20px_60px_rgba(0,0,0,0.15)]" />

            {/* ORBIT CIRCLE */}
            <div className="absolute left-[1%] top-[1%] z-0 aspect-square w-[70%] rounded-full border border-[var(--theme-accent)]/65" />

            <div className="absolute left-[8%] top-[12%] z-0 h-[75%] w-[75%] rotate-[-28deg] rounded-[50%] border border-[var(--theme-orbit]" />

            {/* CONNECTED SERVICE PANELS */}
            <div className="absolute bottom-0 right-0 top-0 z-10 flex w-[62%] flex-col overflow-hidden">
              {services.map((service, index) => (
                <Link
                  key={service.number}
                  href={service.href}
                  className={`group relative min-h-0 flex-1 overflow-hidden ${
                    index !== 2
                      ? "border-b-[3px] border-[var(--theme-bg)]"
                      : ""
                  }`}
                >
                  {/* IMAGE */}
                  <img
                    src={service.image}
                    alt={`${service.title} ${service.second} creative service`}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: service.position }}
                  />

                  {/* CINEMATIC OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/45 transition-colors duration-500 group-hover:from-black/75" />

                  {/* PANEL 02 DIAGONAL SHAPE */}
                  {index === 1 && (
                    <div
                      className="absolute inset-0 bg-[var(--theme-dark)]/65"
                      style={{
                        clipPath:
                          "polygon(0 100%, 21% 0, 59% 0, 39% 100%)",
                      }}
                    />
                  )}

                  {/* PANEL TEXT */}
                  <div className="absolute bottom-[18%] left-[35%] z-10 max-w-[65%] sm:left-[41%]">
                    <span className="mb-2 block text-[8px] tracking-[1.8px] text-white/65">
                      {service.number}
                    </span>

                    <h2 className="font-serif text-[clamp(19px,2.3vw,30px)] leading-[0.96] tracking-[-0.04em] text-white">
                      {service.title}
                      <br />
                      {service.second}
                    </h2>

                    <p className="mt-2 text-[8px] leading-4 text-white/80 sm:text-[9px]">
                      {service.detail}
                    </p>
                  </div>

                  {/* ROUND ARROW */}
                  <span className="absolute bottom-[19%] right-[5%] z-20 grid h-8 w-8 place-items-center rounded-full border border-white/75 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[var(--theme-accent)] group-hover:bg-[var(--theme-accent)] group-hover:text-[var(--theme-accent-contrast)]">
                    <ArrowUpRight size={16} />
                  </span>

                  {/* SUBTLE PANEL HOVER */}
                  <span className="absolute inset-0 border border-white/0 transition-all duration-500 group-hover:border-white/30" />
                </Link>
              ))}
            </div>

            {/* SCULPTURE OVERLAP */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: -15 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="absolute bottom-0 left-0 z-20 h-[89%] w-[53%] overflow-hidden rounded-t-[48%] rounded-b-[2px] bg-[var(--theme-decor)] shadow-[16px_15px_35px_rgba(0,0,0,0.16)]"
            >
              <img
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=90"
                alt="Classical fine art sculpture inspiration"
                className="h-full w-full object-cover object-center grayscale-[65%] sepia-[30%] contrast-[1.12]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 hidden text-white sm:block">
                <span className="block text-[7px] tracking-[2px] text-white/70">
                  ALLOY CREATIVE CO.
                </span>

                <span className="mt-1 block font-serif text-[17px]">
                  Art of Creation
                </span>
              </div>
            </motion.div>

            {/* SMALL FLOATING DETAIL */}
            <div className="absolute bottom-[5%] left-[38%] z-30 hidden border border-[var(--theme-border)] bg-[var(--theme-bg)]/90 px-3 py-2 text-[var(--theme-ink)] backdrop-blur-md sm:block">
              <span className="block text-[7px] tracking-[2px] text-[var(--theme-muted)]">
                ART MEETS
              </span>

              <span className="font-serif text-[16px]">
                Innovation
              </span>
            </div>

            <span className="absolute right-[4%] top-[3%] z-30 text-[30px] text-[var(--theme-accent)]">
              ✳
            </span>
          </motion.div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="pointer-events-none absolute right-[2.5%] top-[42%] z-30 hidden flex-col items-center gap-3 xl:flex">
          <span className="[writing-mode:vertical-rl] rotate-180 text-[8px] tracking-[2px]">
            SCROLL TO EXPLORE
          </span>

          <span className="h-12 w-px bg-[var(--theme-accent)]" />

          <span className="h-3 w-3 rounded-full border border-[var(--theme-ink)]" />
        </div>

        {/* BOTTOM INFORMATION STRIP */}
        <div className="relative z-30 flex flex-col justify-between gap-6 border-t border-[var(--theme-border-strong)] px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:px-10 lg:py-4 xl:px-12">
          <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 sm:gap-x-0">

            <div className="border-r border-[var(--theme-border-strong)] pr-4">
              <span className="block font-serif text-[24px] leading-none">
                Creative
              </span>

              <span className="mt-2 block text-[9px] text-[var(--theme-muted)]">
                Ideas & Production
              </span>
            </div>

            <div className="border-r border-[var(--theme-border-strong)] px-4">
              <span className="block font-serif text-[24px] leading-none">
                Digital
              </span>

              <span className="mt-2 block text-[9px] text-[var(--theme-muted)]">
                Web & Technology
              </span>
            </div>

            <div className="border-r border-[var(--theme-border-strong)] px-4">
              <span className="block font-serif text-[24px] leading-none">
                Growth
              </span>

              <span className="mt-2 block text-[9px] text-[var(--theme-muted)]">
                Strategy & Visibility
              </span>
            </div>

            <div className="flex items-center gap-3 px-4">
              <Globe2
                size={23}
                strokeWidth={1.2}
                className="shrink-0"
              />

              <span className="text-[9px] leading-[1.5] text-[var(--theme-muted)]">
                Worldwide
                <br />
                Collaboration
              </span>
            </div>
          </div>

          {/* BOTTOM CTA */}
          <Link
            href="/contact"
            className="group flex min-h-[66px] items-center gap-4 bg-[var(--theme-dark)] px-5 text-white transition-colors duration-300 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] sm:px-7 lg:min-w-[310px]"
          >
            <Sparkles
              size={19}
              className="shrink-0 text-[var(--theme-accent)] group-hover:text-[var(--theme-accent-contrast)]"
            />

            <span className="font-serif text-[14px]">
              Let's Build Something Exceptional.
            </span>

            <ArrowRight
              size={18}
              className="ml-auto shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
