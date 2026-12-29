
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const industries = [
  {
    number: "01",
    name: "Apparel & Fashion",
    short: "Fashion",
    image: "/images/industries/apparel-fashion.jpg",
    description:
      "From custom embroidery to digital storefronts, we help fashion brands bring their creative vision into the real world.",
    services: [
      "Embroidery",
      "Custom Patches",
      "E-commerce",
    ],
    href: "/industries/apparel-fashion",
  },
  {
    number: "02",
    name: "Sports & Teamwear",
    short: "Sports",
    image: "/images/industries/sports-teamwear.jpg",
    description:
      "Creative production and digital solutions for sports brands, teams and performance apparel businesses.",
    services: [
      "Teamwear",
      "Specialty Embroidery",
      "Branding",
    ],
    href: "/industries/sports-teamwear",
  },
  {
    number: "03",
    name: "Promotional Products",
    short: "Promotional",
    image: "/images/industries/promotional-products.jpg",
    description:
      "We turn brand identities into memorable physical products and scalable digital experiences.",
    services: [
      "Custom Patches",
      "Vector Art",
      "Graphic Design",
    ],
    href: "/industries/promotional-products",
  },
  {
    number: "04",
    name: "Retail & E-commerce",
    short: "Retail",
    image: "/images/industries/retail-ecommerce.jpg",
    description:
      "From storefront design to custom software, we build digital commerce experiences around business needs.",
    services: [
      "Web Development",
      "E-commerce",
      "UI/UX",
    ],
    href: "/industries/retail-ecommerce",
  },
];

export default function IndustryAtlas() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const industry = industries[active];

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[var(--theme-bg-alt)] text-[var(--theme-ink)]"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">

        {/* SECTION HEADER */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                Industries
              </span>
            </div>

            <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--theme-muted)]">
              Alloy / 04
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-[clamp(2.8rem,6.5vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
              Industries we
              <br />
              <span className="font-normal italic">
                work with.
              </span>
            </h2>

            <p className="max-w-[310px] text-sm leading-7 text-[var(--theme-muted)]">
              Different industries. Different challenges.
              One creative and engineering partner.
            </p>
          </div>
        </div>

        {/* INTERACTIVE EXPLORER */}
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.65fr] lg:gap-8">

          {/* INDUSTRY NAVIGATION */}
          <div className="flex min-w-0 flex-col justify-between">

            <div
              role="group"
              aria-label="Select an industry"
              className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {industries.map((item, index) => {
                const selected = active === index;

                return (
                  <button
                    key={item.number}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    className={`
                      group relative flex shrink-0 items-center gap-4
                      rounded-full border px-4 py-3 text-left
                      transition-all duration-300
                      lg:rounded-none lg:border-0 lg:border-b
                      lg:px-0 lg:py-6
                      ${
                        selected
                          ? "border-[var(--theme-accent)] text-[var(--theme-ink)]"
                          : "border-[var(--theme-border)] text-[var(--theme-muted)]"
                      }
                    `}
                  >
                    <span
                      className={`text-[10px] tabular-nums ${
                        selected
                          ? "text-[var(--theme-accent)]"
                          : "text-[var(--theme-muted)]"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span className="text-sm font-medium lg:text-[clamp(1.15rem,1.9vw,1.8rem)] lg:tracking-[-0.045em]">
                      <span className="lg:hidden">
                        {item.short}
                      </span>

                      <span className="hidden lg:inline">
                        {item.name}
                      </span>
                    </span>

                    <span
                      className={`
                        ml-auto hidden h-9 w-9 shrink-0
                        items-center justify-center rounded-full
                        transition-all duration-300 lg:flex
                        ${
                          selected
                            ? "bg-[var(--theme-accent)] text-white"
                            : "bg-transparent text-[var(--theme-muted)]"
                        }
                      `}
                    >
                      <ArrowRight size={17} />
                    </span>

                    {selected && (
                      <motion.span
                        layoutId="industry-active-line"
                        className="absolute bottom-[-1px] left-0 hidden h-[2px] w-full bg-[var(--theme-accent)] lg:block"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <Link
              href="/industries"
              className="group mt-8 hidden w-fit items-center gap-3 text-sm font-medium lg:inline-flex"
            >
              Explore all industries
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* 3D VISUAL STAGE */}
          <div
            className="relative isolate min-w-0 overflow-hidden rounded-[24px] border border-white/10 bg-[var(--theme-dark)] p-3 text-white shadow-[0_25px_70px_rgba(0,0,0,0.15)] md:rounded-[32px] md:p-5"
            style={{ perspective: "1400px" }}
          >

            {/* BACKGROUND LIGHT */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[var(--theme-accent)] opacity-20 blur-[100px]" />

            <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={industry.number}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 18,
                  rotateX: reducedMotion ? 0 : 5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -10,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >

                {/* IMAGE FRAME */}
                <div className="relative overflow-hidden rounded-[16px] border border-white/25 bg-[var(--theme-surface-dark)] p-[5px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:rounded-[22px] md:p-2">

                  <div className="relative aspect-[1.45/1] overflow-hidden rounded-[11px] md:aspect-[1.65/1] md:rounded-[15px]">
                    <Image
                      src={industry.image}
                      alt={industry.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10" />

                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-2 backdrop-blur-md md:left-6 md:top-6">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" />
                      <span className="text-[9px] uppercase tracking-[0.18em] text-white">
                        Industry {industry.number}
                      </span>
                    </div>

                    <span className="absolute bottom-4 right-5 text-[clamp(3rem,7vw,7rem)] font-semibold leading-none tracking-[-0.08em] text-white/90">
                      {industry.number}
                    </span>
                  </div>
                </div>

                {/* INDUSTRY DETAILS */}
                <div className="px-2 pb-3 pt-6 md:px-4 md:pb-4 md:pt-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[clamp(1.7rem,3.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.06em]">
                      {industry.name}
                    </h3>

                    <Link
                      href={industry.href}
                      aria-label={`Explore ${industry.name}`}
                      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent)] md:h-14 md:w-14"
                    >
                      <ArrowUpRight
                        size={21}
                        className="transition-transform group-hover:rotate-45"
                      />
                    </Link>
                  </div>

                  <p className="mt-3 max-w-[540px] text-sm leading-7 text-white/65">
                    {industry.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {industry.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-white/75"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* PROGRESS INDICATOR */}
            <div className="relative mt-3 flex gap-1.5 px-2 pb-2 md:px-4">
              {industries.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className="h-5 flex-1 py-2"
                >
                  <span
                    className={`block h-1 rounded-full transition-colors duration-300 ${
                      active === index
                        ? "bg-[var(--theme-accent)]"
                        : "bg-white/20"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE EXPLORE LINK */}
        <Link
          href="/industries"
          className="mt-7 inline-flex items-center gap-3 text-sm font-medium lg:hidden"
        >
          Explore all industries
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </section>
  );
}
