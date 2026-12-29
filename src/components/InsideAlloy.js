
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function InsideAlloy() {
  return (
    <section
      id="inside-alloy"
      className="relative isolate overflow-hidden bg-[var(--theme-dark)] text-white"
    >
      {/* Fine background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--theme-orbit) 1px, transparent 1px)",
          backgroundSize: "12.5% 100%",
        }}
      />

      {/* Ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-[var(--theme-accent)] opacity-[0.08] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        {/* Top editorial line */}
        <div className="flex items-center justify-between border-b border-white/15 py-6">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" />
            <span className="text-[10px] font-semibold tracking-[0.24em] text-white/65 sm:text-xs">
              INSIDE ALLOY
            </span>
          </div>

          <span className="text-[10px] tracking-[0.18em] text-white/40 sm:text-xs">
            CREATIVE STUDIO / 2026
          </span>
        </div>

        {/* Main statement */}
        <div className="relative grid gap-10 pb-14 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 lg:col-span-9"
          >
            <p className="mb-6 text-xs font-medium tracking-[0.2em] text-[var(--theme-accent)] sm:mb-8">
              NOT JUST WHAT WE DO. HOW WE THINK.
            </p>

            <h2 className="max-w-[1050px] text-[clamp(3.2rem,8.2vw,8.4rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
              We turn
              <span className="block text-white/45">
                possibilities
              </span>
              into <span className="text-[var(--theme-accent)]">progress.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col justify-end lg:col-span-3 lg:pb-3"
          >
            <span className="mb-5 h-10 w-px bg-[var(--theme-accent)]" />

            <p className="max-w-[330px] text-sm leading-7 text-white/65 sm:text-base">
              We bring creative thinking and technical execution together
              to help ambitious businesses make their next move.
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex w-fit items-center gap-3 text-sm font-semibold text-white"
            >
              Get to know Alloy
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[var(--theme-accent)] group-hover:bg-[var(--theme-accent)]">
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Immersive visual composition */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="relative min-h-[430px] overflow-hidden sm:min-h-[540px] lg:min-h-[650px]">
            <Image
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=2000&q=90"
              alt="Creative workspace with artwork and visual experimentation"
              fill
              priority={false}
              unoptimized
              sizes="100vw"
              className="object-cover object-center transition-transform duration-[1800ms] hover:scale-[1.025]"
            />

            {/* Image treatment */}
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

            {/* Image top label */}
            <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-9 sm:top-9">
              <span className="h-px w-8 bg-[var(--theme-accent)]" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-white/85">
                IDEAS IN MOTION
              </span>
            </div>

            {/* Image bottom statement */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-7 p-6 sm:flex-row sm:items-end sm:p-10 lg:p-14">
              <div className="max-w-[600px]">
                <p className="mb-3 text-[10px] font-semibold tracking-[0.22em] text-white/65">
                  OUR POINT OF VIEW
                </p>

                <p className="text-2xl font-medium leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                  Good work starts with a different way of seeing.
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/60 text-white">
                <ArrowDownRight size={22} strokeWidth={1.4} />
              </div>
            </div>
          </div>

          {/* Floating editorial marker */}
          <div className="absolute -right-2 top-10 hidden translate-x-1/2 rotate-90 origin-center lg:block">
            <span className="text-[9px] tracking-[0.3em] text-white/45">
              CREATIVE / DIGITAL / TECHNOLOGY
            </span>
          </div>
        </motion.div>

        {/* Closing brand statement */}
        <div className="grid gap-8 border-t border-white/15 py-12 sm:grid-cols-12 sm:items-center lg:py-16">
          <div className="sm:col-span-4">
            <p className="text-xs tracking-[0.2em] text-white/45">
              ONE STUDIO. DIFFERENT PERSPECTIVES.
            </p>
          </div>

          <div className="sm:col-span-8">
            <p className="max-w-[750px] text-lg leading-8 tracking-[-0.02em] text-white/75 sm:text-xl">
              From the first spark of an idea to the details that bring it
              to life, we believe the best outcomes happen when creativity
              and execution work together.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom transition accent */}
      <div className="h-[3px] w-full bg-[var(--theme-accent)]" />
    </section>
  );
}
