
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from "lucide-react";

const stages = [
  {
    number: "01",
    label: "THE FIRST SIGNAL",
    title: "Discover",
    accent: "Understand before we create.",
    description:
      "Every meaningful result starts with understanding. We explore your goals, audience, challenges and opportunities before deciding what needs to happen next.",
    details: ["Business context", "Audience & objectives", "The real opportunity"],
    position: "01 / 04",
  },
  {
    number: "02",
    label: "FINDING DIRECTION",
    title: "Define",
    accent: "Give every idea a direction.",
    description:
      "We turn what we learn into a clear direction. The right priorities, a thoughtful strategy and a practical plan give the entire project a stronger foundation.",
    details: ["Creative direction", "Project strategy", "Clear execution plan"],
    position: "02 / 04",
  },
  {
    number: "03",
    label: "MADE WITH INTENTION",
    title: "Create",
    accent: "Where ideas become real.",
    description:
      "Design, technology and production come together. We build with purpose, pay attention to the details and keep every element connected to the bigger picture.",
    details: ["Design & development", "Creative production", "Quality-led execution"],
    position: "03 / 04",
  },
  {
    number: "04",
    label: "BUILT TO MOVE FORWARD",
    title: "Deliver",
    accent: "Make the result count.",
    description:
      "We refine the details, prepare the final delivery and help move your project forward. The goal isn't simply to finish the work — it's to make it work.",
    details: ["Final refinement", "Launch & delivery", "Ongoing support"],
    position: "04 / 04",
  },
];

function SignalArtwork({ progress, activeIndex }) {
  const lineProgress = useSpring(progress, {
    stiffness: 75,
    damping: 24,
    mass: 0.5,
  });

  const glowOpacity = useTransform(
    lineProgress,
    [0, 0.15, 0.85, 1],
    [0.15, 0.7, 0.7, 0.2]
  );

  return (
    <div className="relative w-full aspect-[1/1.05] max-w-[650px] mx-auto">
      {/* Ambient field */}
      <div
        className="absolute inset-[12%] rounded-full blur-[85px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--theme-accent) 16%, transparent), transparent 68%)",
          opacity: 0.75,
        }}
      />

      {/* Technical grid */}
      <div
        className="absolute inset-[5%] rounded-[50%]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--theme-ink) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--theme-ink) 7%, transparent) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
        }}
      />

      {/* Orbit rings */}
      <div
        className="absolute inset-[15%] rounded-full border"
        style={{ borderColor: "var(--theme-border)" }}
      />
      <div
        className="absolute inset-[25%] rounded-full border border-dashed"
        style={{ borderColor: "var(--theme-border-strong)" }}
      />
      <div
        className="absolute inset-[36%] rounded-full border"
        style={{ borderColor: "var(--theme-border)" }}
      />

      {/* Central signal */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[30%] aspect-square rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--theme-accent) 19%, transparent), transparent 70%)",
            opacity: glowOpacity,
          }}
        />

        <svg
          viewBox="0 0 500 500"
          className="relative w-full h-full overflow-visible"
          fill="none"
          aria-label="A continuous signal connecting four stages"
          role="img"
        >
          <defs>
            <filter id="signalGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Fine structural lines */}
          <path
            d="M65 250 H435 M250 65 V435"
            stroke="var(--theme-border-strong)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />

          {/* Continuous route */}
          <path
            d="M65 250 C105 250 112 155 175 155 C230 155 220 330 285 330 C345 330 330 205 390 205 C420 205 415 250 435 250"
            stroke="var(--theme-border-strong)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <motion.path
            d="M65 250 C105 250 112 155 175 155 C230 155 220 330 285 330 C345 330 330 205 390 205 C420 205 415 250 435 250"
            stroke="var(--theme-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            style={{ pathLength: lineProgress }}
            filter="url(#signalGlow)"
          />

          {/* Four connection points */}
          {[
            { x: 65, y: 250 },
            { x: 175, y: 155 },
            { x: 285, y: 330 },
            { x: 435, y: 250 },
          ].map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r="15"
                fill="var(--theme-bg-alt)"
                stroke="var(--theme-border-strong)"
                strokeWidth="1"
              />
              <motion.circle
                cx={point.x}
                cy={point.y}
                r="7"
                animate={{
                  fill:
                    activeIndex >= index
                      ? "var(--theme-accent)"
                      : "var(--theme-bg-alt)",
                  scale: activeIndex === index ? 1.35 : 1,
                }}
                transition={{ duration: 0.35 }}
                style={{ transformOrigin: `${point.x}px ${point.y}px` }}
              />
              {activeIndex === index && (
                <motion.circle
                  cx={point.x}
                  cy={point.y}
                  r="17"
                  stroke="var(--theme-accent)"
                  strokeWidth="1"
                  initial={{ opacity: 0.8, scale: 0.7 }}
                  animate={{ opacity: 0, scale: 1.8 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  style={{
                    transformOrigin: `${point.x}px ${point.y}px`,
                  }}
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Coordinates */}
      <span
        className="absolute top-[12%] left-[10%] text-[9px] tracking-[0.2em]"
        style={{ color: "var(--theme-muted)" }}
      >
        AL / 01
      </span>
      <span
        className="absolute top-[12%] right-[8%] text-[9px] tracking-[0.2em]"
        style={{ color: "var(--theme-muted)" }}
      >
        SIGNAL ACTIVE
      </span>
      <span
        className="absolute bottom-[12%] left-[10%] text-[9px] tracking-[0.2em]"
        style={{ color: "var(--theme-muted)" }}
      >
        SYSTEM / 2026
      </span>
      <span
        className="absolute bottom-[12%] right-[8%] text-[9px] tracking-[0.2em]"
        style={{ color: "var(--theme-muted)" }}
      >
        {stages[activeIndex].position}
      </span>

      {/* Moving indicator */}
      <motion.div
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: activeIndex * 90 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{
            backgroundColor: "var(--theme-accent)",
            boxShadow: "0 0 24px var(--theme-accent)",
          }}
        />
      </motion.div>
    </div>
  );
}

export default function Approach() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextIndex = Math.min(
      stages.length - 1,
      Math.floor(value * stages.length)
    );

    setActiveIndex(nextIndex);
  });

  const currentStage = stages[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative"
      style={{
        backgroundColor: "var(--theme-bg-alt)",
        color: "var(--theme-ink)",
      }}
    >
      {/* Intro */}
      <div className="px-5 md:px-10 lg:px-16 pt-24 md:pt-32 pb-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span
              className="w-8 h-px"
              style={{ backgroundColor: "var(--theme-accent)" }}
            />
            <span
              className="text-[10px] tracking-[0.24em] font-semibold"
              style={{ color: "var(--theme-muted)" }}
            >
              THE ALLOY APPROACH / 04
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-end">
            <h2 className="text-[clamp(2.7rem,6vw,5.8rem)] leading-[0.98] tracking-[-0.065em] font-medium max-w-[850px]">
              Good work is
              <br />
              <span style={{ color: "var(--theme-accent)" }}>
                never accidental.
              </span>
            </h2>

            <p
              className="text-sm md:text-base leading-[1.9] max-w-[440px] lg:justify-self-end pb-1"
              style={{ color: "var(--theme-muted)" }}
            >
              A considered process connects every decision. From the first
              conversation to the final result, we make sure each move has a
              reason.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll-driven experience */}
      <div className="relative" style={{ height: "320vh" }}>
        <div className="sticky top-0 min-h-screen flex items-center overflow-hidden">
          <div className="max-w-[1400px] w-full mx-auto px-5 md:px-10 lg:px-16 py-12">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-16 items-center">
              {/* Stage information */}
              <div className="relative z-10 order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-8">
                  <span
                    className="text-xs font-semibold tracking-[0.18em]"
                    style={{ color: "var(--theme-accent)" }}
                  >
                    {currentStage.label}
                  </span>
                  <span
                    className="h-px w-12"
                    style={{ backgroundColor: "var(--theme-border-strong)" }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.number}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <div
                      className="text-[11px] tracking-[0.22em] mb-5"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      PHASE {currentStage.number}
                    </div>

                    <h3 className="text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.07em] font-medium mb-5">
                      {currentStage.title}
                      <span style={{ color: "var(--theme-accent)" }}>.</span>
                    </h3>

                    <p className="text-lg md:text-xl font-medium mb-4">
                      {currentStage.accent}
                    </p>

                    <p
                      className="text-sm md:text-[15px] leading-[1.9] max-w-[470px]"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      {currentStage.description}
                    </p>

                    <div
                      className="mt-8 pt-6 border-t max-w-[470px]"
                      style={{ borderColor: "var(--theme-border)" }}
                    >
                      {currentStage.details.map((detail, index) => (
                        <div
                          key={detail}
                          className="flex items-center gap-4 py-2.5"
                        >
                          <span
                            className="text-[10px] tabular-nums"
                            style={{ color: "var(--theme-accent)" }}
                          >
                            0{index + 1}
                          </span>
                          <span className="text-xs md:text-sm">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Stage navigation */}
                <div className="flex items-center gap-3 mt-10">
                  {stages.map((stage, index) => (
                    <div
                      key={stage.number}
                      className="h-[3px] flex-1 max-w-14 overflow-hidden"
                      style={{ backgroundColor: "var(--theme-border)" }}
                    >
                      <motion.div
                        className="h-full"
                        style={{ backgroundColor: "var(--theme-accent)" }}
                        animate={{
                          scaleX: activeIndex >= index ? 1 : 0,
                        }}
                        initial={false}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                  ))}

                  <span
                    className="text-[10px] tracking-[0.15em] ml-2"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    {currentStage.position}
                  </span>
                </div>
              </div>

              {/* Single continuous visual */}
              <div className="order-1 lg:order-2">
                <SignalArtwork
                  progress={scrollYProgress}
                  activeIndex={activeIndex}
                />
              </div>
            </div>

            {/* Bottom scroll hint */}
            <div
              className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-3 text-[9px] tracking-[0.2em]"
              style={{ color: "var(--theme-muted)" }}
            >
              <ArrowDownRight size={13} />
              SCROLL TO EXPLORE THE PROCESS
            </div>
          </div>
        </div>
      </div>

      {/* Closing line */}
      <div className="px-5 md:px-10 lg:px-16 pb-24 md:pb-32">
        <div
          className="max-w-[1400px] mx-auto border-t pt-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
          style={{ borderColor: "var(--theme-border)" }}
        >
          <div>
            <span
              className="text-[10px] tracking-[0.22em] block mb-4"
              style={{ color: "var(--theme-muted)" }}
            >
              ONE CONNECTED PROCESS
            </span>
            <p className="text-2xl md:text-4xl tracking-[-0.04em] font-medium max-w-[650px] leading-tight">
              Different disciplines.
              <br />
              <span style={{ color: "var(--theme-accent)" }}>
                One considered outcome.
              </span>
            </p>
          </div>

          <a
            href="/about"
            className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.12em] group"
          >
            MORE ABOUT ALLOY
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{
                backgroundColor: "var(--theme-accent)",
                color: "var(--theme-accent-contrast)",
              }}
            >
              <MoveUpRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
