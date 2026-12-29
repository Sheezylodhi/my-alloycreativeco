
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const creativeItems = [
  {
    name: "EMBROIDERY DIGITIZING",
    image: "/images/exhibition/embroidery-detail.jpg",
    href: "/services/embroidery-digitizing",
    left: "1%",
    top: "37%",
    width: "16%",
    height: "190px",
    rotate: "-3deg",
    z: 2,
  },
  {
    name: "VECTOR ART",
    image: "/images/exhibition/vector-art.jpg",
    href: "/services/vector-art",
    left: "14%",
    top: "25%",
    width: "17%",
    height: "220px",
    rotate: "2deg",
    z: 3,
  },
  {
    name: "CUSTOM PATCHES",
    image: "/images/exhibition/custom-patches.jpg",
    href: "/services/custom-embroidered-patches",
    left: "29%",
    top: "39%",
    width: "16%",
    height: "185px",
    rotate: "-2deg",
    z: 4,
  },
  {
    name: "3D PUFF",
    image: "/images/exhibition/3d-puff-cap.jpg",
    href: "/services/3d-puff-specialty-embroidery",
    left: "43%",
    top: "22%",
    width: "18%",
    height: "235px",
    rotate: "2deg",
    z: 5,
  },
  {
    name: "APPAREL EMBROIDERY",
    image: "/images/exhibition/apparel-embroidery.jpg",
    href: "/services/creative-production",
    left: "59%",
    top: "38%",
    width: "17%",
    height: "190px",
    rotate: "-2deg",
    z: 6,
  },
  {
    name: "GRAPHIC DESIGN",
    image: "/images/exhibition/brand-graphic-design.jpg",
    href: "/services/digital-growth",
    left: "75%",
    top: "26%",
    width: "18%",
    height: "220px",
    rotate: "3deg",
    z: 3,
  },
];

const digitalProjects = [
  {
    name: "ZS Digitizing",
    type: "E-commerce / Digital platform",
    image: "/images/work/zs-digitizing-cover.jpg",
    href: "/work/zs-digitizing",
  },
  {
    name: "Rebels Jacket",
    type: "E-commerce / Fashion",
    image: "/images/work/rebels-jacket-cover.jpg",
    href: "/work/rebels-jacket",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SelectedWork() {
  return (
    <section
      id="selected-work"
      className="overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-ink)]"
    >
      {/* CREATIVE EXHIBITION */}
      <div className="px-5 pb-8 pt-28 md:px-10 md:pt-36">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-[1600px]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--theme-muted)]">
              Selected work / 01
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--theme-muted)]">
              Creative production
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.8] tracking-[-0.09em]">
              Made by hand.
              <br />
              <span className="font-normal italic">
                Made to matter.
              </span>
            </h2>

            <p className="max-w-[280px] pb-1 text-sm leading-6 text-[var(--theme-muted)]">
              From the first stitch to the final detail, explore
              our creative production work.
            </p>
          </div>
        </motion.div>
      </div>

      {/* CONTINUOUS COLLAGE */}
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mt-8 h-[490px] overflow-hidden bg-[var(--theme-bg-alt)] md:mt-12 md:h-[570px]"
      >
        {/* Fine editorial lines */}
        <div className="absolute left-0 right-0 top-1/2 h-px bg-[var(--theme-border)]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--theme-border)] opacity-60" />

        <div className="absolute left-5 right-5 top-6 flex justify-between md:left-10 md:right-10">
          <span className="text-[9px] uppercase tracking-[0.16em]">
            Embroidery
          </span>
          <span className="text-[9px] uppercase tracking-[0.16em]">
            Vector & Artwork
          </span>
          <span className="text-[9px] uppercase tracking-[0.16em]">
            Apparel
          </span>
        </div>

        {/* Image strip: swipe horizontally on small screens */}
        <div className="absolute inset-0 overflow-x-auto overflow-y-hidden md:overflow-hidden">
          <div className="relative h-full min-w-[900px] md:min-w-0">
            {creativeItems.map((item, index) => (
              <Link
                href={item.href}
                key={item.name}
                className="group absolute block"
                style={{
                  left: item.left,
                  top: item.top,
                  width: item.width,
                  height: item.height,
                  zIndex: item.z,
                  transform: `rotate(${item.rotate})`,
                }}
              >
                <div className="relative h-full w-full overflow-hidden shadow-[0_15px_40px_rgba(23,25,27,0.12)] transition-all duration-700 group-hover:z-20 group-hover:scale-105 group-hover:rotate-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="22vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/0" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-5 right-5 flex items-center justify-between md:left-10 md:right-10">
          <span className="text-[9px] uppercase tracking-[0.16em]">
            Craft / Precision / Detail
          </span>
          <span className="text-[9px] uppercase tracking-[0.16em]">
            Explore the disciplines ↗
          </span>
        </div>
      </motion.div>

      {/* DISCIPLINE NAMES */}
      <div className="mx-auto max-w-[1600px] px-5 py-8 md:px-10 md:py-10">
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {creativeItems.map((item, index) => (
            <Link
              href={item.href}
              key={item.name}
              className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-[var(--theme-muted)] transition-colors hover:text-[var(--theme-accent)]"
            >
              <span className="text-[var(--theme-accent)]">
                0{index + 1}
              </span>
              {item.name}
              <ArrowUpRight
                size={11}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* DIGITAL WORK — A DIFFERENT VISUAL WORLD */}
     
{/* DIGITAL DIMENSIONS — 3D SHOWCASE */}
<section className="relative isolate overflow-hidden bg-[#17191B] text-white">

  {/* ATMOSPHERE */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute left-1/2 top-[35%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#F0643B]/10 blur-[150px]" />
    <div className="absolute inset-0 opacity-[0.09]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
        backgroundSize: "90px 90px",
      }}
    />
  </div>

  <div className="relative mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">

    {/* INTRO */}
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative z-10"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
          02 / Digital dimensions
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
          Alloy digital studio
        </span>
      </div>

      <h3 className="mt-12 text-[clamp(4rem,12vw,11rem)] font-semibold leading-[0.75] tracking-[-0.1em]">
        Beyond
        <br />
        <span className="ml-[12vw] font-normal italic text-white/40">
          the screen.
        </span>
      </h3>

      <p className="mt-10 max-w-[340px] text-sm leading-7 text-white/50 md:ml-[58%]">
        Digital experiences are more than interfaces.
        They are entire worlds built around an idea.
      </p>
    </motion.div>

    {/* 3D EXHIBITION STAGE */}
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative mt-20 min-h-[570px] md:mt-24 md:min-h-[790px]"
    >

      {/* ORBIT RINGS */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 md:h-[690px] md:w-[690px]"
        style={{ transform: "translate(-50%, -50%) rotateX(68deg)" }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F0643B]/20"
        style={{ transform: "translate(-50%, -50%) rotateX(68deg) rotateZ(-25deg)" }}
      />

      {/* FLOATING PROJECT LABEL */}
      <div className="absolute left-0 top-8 z-30 md:left-5 md:top-16">
        <span className="text-[9px] uppercase tracking-[0.22em] text-[#F0643B]">
          Project / 001
        </span>
        <p className="mt-2 text-xs text-white/55">Commerce experience</p>
      </div>

      <div className="absolute bottom-10 right-0 z-30 text-right md:bottom-20 md:right-5">
        <span className="text-[9px] uppercase tracking-[0.22em] text-[#F0643B]">
          Project / 002
        </span>
        <p className="mt-2 text-xs text-white/55">Fashion commerce</p>
      </div>

      {/* MAIN FLOATING DIGITAL OBJECT */}
      <Link
        href="/work/zs-digitizing"
        className="group absolute left-1/2 top-[48%] z-20 block w-[90%] max-w-[900px] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            y: [0, -13, 0],
            rotateX: [3, 0, 3],
            rotateY: [-7, -3, -7],
            rotateZ: [-2, -1, -2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.035,
            rotateY: 0,
            rotateX: 0,
            transition: { duration: 0.5 },
          }}
          style={{
            perspective: "1400px",
            transformStyle: "preserve-3d",
          }}
          className="relative"
        >
          {/* DEPTH LAYERS */}
          <div
            className="absolute -inset-3 rounded-sm bg-[#F0643B]/20 blur-xl"
            style={{ transform: "translateZ(-50px)" }}
          />
          <div
            className="absolute inset-0 border border-white/20 bg-[#292E32]"
            style={{ transform: "translateZ(-25px) translateY(20px)" }}
          />

          {/* SCREEN */}
          <div
            className="relative aspect-[1.55/1] overflow-hidden border border-white/25 bg-[#292E32] shadow-[0_50px_120px_rgba(0,0,0,0.55)]"
            style={{ transform: "translateZ(30px)" }}
          >
            <Image
              src="/images/work/zs-digitizing-cover.jpg"
              alt="ZS Digitizing digital platform"
              fill
              priority={false}
              sizes="(max-width: 768px) 90vw, 900px"
              className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
              <div>
                <span className="text-[9px] uppercase tracking-[0.22em] text-white/65">
                  Digital commerce
                </span>
                <h4 className="mt-2 text-3xl font-semibold tracking-[-0.07em] md:text-6xl">
                  ZS Digitizing
                </h4>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black md:h-14 md:w-14">
                <ArrowUpRight size={21} />
              </span>
            </div>
          </div>

          {/* OBJECT SIDE / DEPTH */}
          <div
            className="absolute inset-x-0 -bottom-5 h-5 bg-[#F0643B]/40"
            style={{ transform: "rotateX(-90deg) translateZ(-10px)", transformOrigin: "top" }}
          />
        </motion.div>
      </Link>

      {/* SECOND FLOATING SCREEN */}
      <Link
        href="/work/rebels-jacket"
        className="group absolute bottom-0 right-0 z-30 block w-[43%] max-w-[390px] md:bottom-4 md:right-[3%]"
      >
        <motion.div
          animate={{
            y: [0, 12, 0],
            rotateY: [8, 4, 8],
            rotateX: [-2, 1, -2],
            rotateZ: [3, 2, 3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.07,
            rotateY: 0,
            rotateZ: 0,
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative"
        >
          <div className="absolute -inset-2 bg-[#F0643B]/15 blur-xl" />

          <div
            className="relative aspect-[0.95/1] overflow-hidden border border-white/25 bg-[#292E32] shadow-[0_35px_90px_rgba(0,0,0,0.6)]"
            style={{ transform: "translateZ(35px)" }}
          >
            <Image
              src="/images/work/rebels-jacket-cover.jpg"
              alt="Rebels Jacket online store"
              fill
              sizes="(max-width: 768px) 43vw, 390px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6">
              <span className="text-[8px] uppercase tracking-[0.2em] text-white/60">
                Fashion / E-commerce
              </span>
              <h4 className="mt-1 text-xl font-semibold tracking-[-0.06em] md:text-3xl">
                Rebels Jacket
              </h4>
            </div>
          </div>
        </motion.div>
      </Link>

      {/* FLOATING ORBIT DETAIL */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute left-[8%] top-[62%] z-10 hidden h-16 w-16 items-center justify-center rounded-full border border-[#F0643B]/40 md:flex"
      >
        <div className="h-2 w-2 rounded-full bg-[#F0643B] shadow-[0_0_20px_#F0643B]" />
      </motion.div>

    </motion.div>

    {/* FOOTER */}
    <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-7">
      <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
        Design / Development / Experience
      </span>

      <Link
        href="/work"
        className="group inline-flex items-center gap-3 text-sm text-white"
      >
        Explore all previous work
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-all group-hover:rotate-45 group-hover:border-[#F0643B] group-hover:bg-[#F0643B]">
          <ArrowUpRight size={16} />
        </span>
      </Link>
    </div>

  </div>
</section>


      {/* ALL WORK LINK */}
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <Link
          href="/work"
          className="group flex items-end justify-between gap-5"
        >
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--theme-muted)]">
              The complete collection
            </span>
            <h3 className="mt-4 text-[clamp(2.7rem,7vw,6.5rem)] font-semibold leading-[0.85] tracking-[-0.08em]">
              Our Previous Work
              <span className="text-[var(--theme-accent)]">.</span>
            </h3>
          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--theme-border-strong)] transition-all duration-300 group-hover:rotate-45 group-hover:border-[var(--theme-accent)] group-hover:bg-[var(--theme-accent)] group-hover:text-white md:h-16 md:w-16">
            <ArrowUpRight size={23} />
          </span>
        </Link>
      </div>
    </section>
  );
}
