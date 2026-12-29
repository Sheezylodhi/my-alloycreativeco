
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const disciplines = [
  {
    number: "01",
    word: "MAKE",
    category: "CREATIVE PRODUCTION",
    title: "Creative & Apparel Production",
    description:
      "We help apparel brands, clothing manufacturers and businesses transform creative ideas into production-ready artwork and embroidered products. From embroidery digitizing and vector art to custom embroidered patches and specialty embroidery, we focus on precision and production quality.",
    services: [
      "Embroidery Digitizing",
      "Vector Art & Artwork",
      "Custom Embroidered Patches",
      "Specialty Embroidery",
      "Custom Apparel Decoration",
    ],
    href: "/services/creative-production",
    action: "Explore Creative Production",
    symbol: "M",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
    alt: "Fashion apparel and creative production",
  },
  {
    number: "02",
    word: "BUILD",
    category: "DIGITAL ENGINEERING",
    title: "Web & Software Development",
    description:
      "We design and develop digital experiences, business websites and custom software that help companies operate, connect and grow. From user-focused UI/UX design to custom web applications and WordPress development, we turn complex requirements into practical digital solutions.",
    services: [
      "Website Design & Development",
      "Custom Software Development",
      "UI/UX Design",
      "WordPress Development",
      "Web Applications",
    ],
    href: "/services/web-development",
    action: "Explore Web & Software",
    symbol: "B",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    alt: "Modern web development workspace",
  },
  {
    number: "03",
    word: "GROW",
    category: "DIGITAL GROWTH",
    title: "Digital Growth & Business Support",
    description:
      "We help businesses strengthen their online presence through search engine optimization, creative design and ongoing digital support. From SEO and graphic design to website maintenance, hosting setup and professional business email, we support the infrastructure behind your digital growth.",
    services: [
      "Search Engine Optimization (SEO)",
      "Graphic Design",
      "Website Maintenance",
      "Hosting Setup",
      "Business Email Solutions",
    ],
    href: "/services/digital-growth",
    action: "Explore Digital Growth",
    symbol: "G",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    alt: "Digital analytics and business growth",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AlloyUniverse() {
  return (
    <section
      id="disciplines"
      aria-labelledby="alloy-universe-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{
        backgroundColor: "var(--theme-bg-alt)",
        color: "var(--theme-ink)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-px"
        style={{ backgroundColor: "var(--theme-border)" }}
      />

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

        {/* INTRODUCTION */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <span
                className="h-[2px] w-8"
                style={{ backgroundColor: "var(--theme-accent)" }}
              />
              <span
                className="text-[10px] font-semibold tracking-[0.22em]"
                style={{ color: "var(--theme-muted)" }}
              >
                01 — WHAT WE DO
              </span>
            </div>

            <p
              className="mt-4 text-[11px] tracking-[0.15em]"
              style={{ color: "var(--theme-muted)" }}
            >
              THE ALLOY DISCIPLINES
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2
              id="alloy-universe-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl"
            >
              Three worlds.
              <br />
              <span style={{ color: "var(--theme-muted)" }}>
                One creative force.
              </span>
            </h2>

            <div
              className="mt-6 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-end sm:justify-between"
              style={{ borderColor: "var(--theme-border)" }}
            >
              <p
                className="max-w-xl text-[13px] leading-6 sm:text-sm"
                style={{ color: "var(--theme-muted)" }}
              >
                Alloy Creative Co. brings creative production, digital
                engineering and business growth together. We connect
                craftsmanship, technology and strategy to help businesses
                move from ideas to meaningful outcomes.
              </p>

              <span
                className="shrink-0 text-[10px] font-semibold tracking-[0.2em]"
                style={{ color: "var(--theme-accent)" }}
              >
                MAKE / BUILD / GROW
              </span>
            </div>
          </div>
        </motion.div>

        {/* DISCIPLINES */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          {disciplines.map((item, index) => (
            <motion.article
              key={item.number}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.08 }}
              className="group relative border-t py-7 sm:py-9 lg:py-10"
              style={{ borderColor: "var(--theme-border)" }}
            >
              <div
                className="absolute left-0 top-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
                style={{ backgroundColor: "var(--theme-accent)" }}
              />

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-6">

                {/* NUMBER & CATEGORY */}
                <div className="flex items-center justify-between lg:col-span-1 lg:block">
                  <span
                    className="text-[11px] font-medium tracking-widest"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    / {item.number}
                  </span>

                  <span
                    className="text-[9px] font-semibold tracking-[0.16em] lg:mt-3 lg:block"
                    style={{ color: "var(--theme-accent)" }}
                  >
                    {item.category}
                  </span>
                </div>

                {/* TYPOGRAPHY */}
                <div className="overflow-hidden lg:col-span-4">
                  <Link
                    href={item.href}
                    aria-label={item.action}
                    className="group/word inline-flex items-center gap-2 outline-none"
                  >
                    <h3
                      className="text-[clamp(3.5rem,7vw,6.5rem)] font-bold leading-[0.82] tracking-[-0.085em] transition-transform duration-500 group-hover:translate-x-2"
                      style={{ color: "var(--theme-ink)" }}
                    >
                      {item.word}
                    </h3>

                    <MoveUpRight
                      className="h-6 w-6 shrink-0 -translate-x-2 translate-y-2 opacity-0 transition-all duration-500 group-hover/word:translate-x-0 group-hover/word:translate-y-0 group-hover/word:opacity-100"
                      style={{ color: "var(--theme-accent)" }}
                    />
                  </Link>

                  <p
                    className="mt-3 text-[9px] font-medium tracking-[0.19em]"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    {item.title.toUpperCase()}
                  </p>
                </div>

               
{/* IMAGE */}
<div className="relative lg:col-span-2">
  {/* Soft accent shadow */}
  <div
    aria-hidden="true"
    className="absolute -inset-2 rounded-[1.6rem] opacity-20 blur-xl transition-opacity duration-700 group-hover:opacity-40"
    style={{ backgroundColor: "var(--theme-accent)" }}
  />

  {/* Image frame */}
  <div
    className="relative aspect-[16/10] overflow-hidden rounded-2xl border p-1.5 shadow-xl transition-all duration-700 group-hover:-translate-y-1 group-hover:shadow-2xl lg:aspect-[3/4]"
    style={{
      borderColor: "var(--theme-border)",
      backgroundColor: "var(--theme-bg)",
      boxShadow: "0 16px 40px rgba(0,0,0,0.10)",
    }}
  >
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <Image
        src={item.image}
        alt={item.alt}
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 18vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />

      {/* Image overlay */}
      <div
        className="absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-0"
        style={{
          backgroundColor: "var(--theme-dark)",
          mixBlendMode: "multiply",
        }}
      />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />

      {/* Corner accent */}
      <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:bg-[var(--theme-accent)]">
        <ArrowUpRight size={17} />
      </div>
    </div>
  </div>
</div>


                {/* DESCRIPTION */}
                <div className="lg:col-span-5">
                  <h4 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {item.title}
                  </h4>

                  <p
                    className="mt-3 max-w-2xl text-[13px] leading-6 sm:text-sm"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
                    {item.services.map((service, serviceIndex) => (
                      <span
                        key={service}
                        className="text-[10px] leading-5 sm:text-[11px]"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {service}
                        {serviceIndex !== item.services.length - 1 && (
                          <span
                            className="ml-2"
                            style={{ color: "var(--theme-accent)" }}
                          >
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide transition-all hover:gap-4"
                    style={{ color: "var(--theme-ink)" }}
                  >
                    {item.action}
                    <ArrowUpRight
                      size={15}
                      style={{ color: "var(--theme-accent)" }}
                    />
                  </Link>
                </div>
              </div>

              {/* BACKGROUND SYMBOL */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none text-[12rem] font-bold leading-none tracking-[-0.1em] opacity-[0.035] transition-opacity duration-500 group-hover:opacity-[0.07] lg:block"
                style={{ color: "var(--theme-accent)" }}
              >
                {item.symbol}
              </span>
            </motion.article>
          ))}

          <div
            className="border-t"
            style={{ borderColor: "var(--theme-border)" }}
          />
        </div>

        {/* CLOSING STATEMENT */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p
            className="max-w-xl text-[13px] leading-6 sm:text-sm"
            style={{ color: "var(--theme-muted)" }}
          >
            Different disciplines. Connected thinking. One studio built
            to bring ambitious ideas to life.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider transition-all hover:gap-4"
            style={{ color: "var(--theme-accent)" }}
          >
            EXPLORE ALL SERVICES
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
