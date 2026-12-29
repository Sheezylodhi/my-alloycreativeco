"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  ScanLine,
  Code2,
  BadgeCheck,
  PenTool,
} from "lucide-react";

const DURATION = 6000;

const clients = [
  {
    name: "Client Name",
    company: "Creative Studio",
    service: "Embroidery Digitizing",
    icon: ScanLine,
    quote:
      "Alloy understood our vision from the very beginning. The precision, communication, and final quality made the entire experience exceptional.",
  },
  {
    name: "Client Name",
    company: "Digital Brand",
    service: "Web Development",
    icon: Code2,
    quote:
      "The team transformed our ideas into a digital experience that felt modern, purposeful, and genuinely aligned with our brand.",
  },
  {
    name: "Client Name",
    company: "Apparel Company",
    service: "Custom Embroidered Patches",
    icon: BadgeCheck,
    quote:
      "From the first discussion to final delivery, the attention to detail and consistency of the work were outstanding.",
  },
  {
    name: "Client Name",
    company: "Design Studio",
    service: "Vector Artwork",
    icon: PenTool,
    quote:
      "Clean artwork, thoughtful execution, and a collaborative process. The final files were exactly what our production team needed.",
  },
];

export default function ClientJournal() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [progress, setProgress] = useState(0);

  const reduceMotion = useReducedMotion();

  const current = clients[active];
  const isPaused = paused || hovered || focused || reduceMotion;

  // Automatic testimonial rotation
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 100 / 60, 100));
    }, 100);

    return () => clearInterval(timer);
  }, [isPaused, active]);

  // Change testimonial when progress completes
  useEffect(() => {
    if (progress >= 100) {
      setActive((prev) => (prev + 1) % clients.length);
      setProgress(0);
    }
  }, [progress]);

  const selectClient = (index) => {
    setActive(index);
    setProgress(0);
  };

  const changeClient = (direction) => {
    setActive(
      (prev) =>
        (prev + direction + clients.length) % clients.length
    );
    setProgress(0);
  };

  return (
    <section
      aria-labelledby="client-journal-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      className="relative isolate overflow-hidden bg-[#F0F1EF] py-20 text-[#17191B] md:py-28"
    >
      {/* Subtle background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #17191B 0px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section header */}
        <div className="flex items-center justify-between border-b border-[#17191B]/25 pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#F0643B]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.23em]">
              Client Journal
            </span>
          </div>

          <span className="font-mono text-xs text-[#17191B]/55">
            ALLOY / 07
          </span>
        </div>

        {/* Main testimonial */}
        <div className="relative grid gap-6 py-12 md:grid-cols-[0.65fr_2fr] md:gap-10 md:py-20 lg:py-24">

          {/* Signature quotation artwork */}
          <div
            aria-hidden="true"
            className="relative hidden md:block"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute -left-3 -top-12 select-none font-serif text-[230px] leading-none text-[#F0643B] lg:text-[340px]"
            >
              “
            </motion.div>

            <div className="absolute bottom-0 left-0 flex items-center gap-3">
              <span className="h-px w-10 bg-[#F0643B]" />

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#17191B]/60">
                In their words
              </span>
            </div>
          </div>

          {/* Animated testimonial */}
          <div className="min-w-0">
            <h2
              id="client-journal-title"
              className="mb-7 text-sm font-medium tracking-wide text-[#17191B]/55"
            >
              What our clients say
            </h2>

            <div className="min-h-[320px] sm:min-h-[260px] lg:min-h-[250px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{
                    opacity: 0,
                    y: 24,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                    filter: "blur(6px)",
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <blockquote className="max-w-[950px] text-[27px] font-medium leading-[1.25] tracking-[-0.045em] sm:text-4xl lg:text-[46px] xl:text-[52px]">
                    {current.quote}
                  </blockquote>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="h-11 w-[3px] bg-[#F0643B]" />

                    <div>
                      <p className="text-base font-semibold">
                        {current.name}
                      </p>

                      <p className="mt-1 text-sm text-[#17191B]/60">
                        {current.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Client navigation */}
        <div className="border-t border-[#17191B]/25">

          <div className="flex items-center justify-between py-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#17191B]/60">
              Client perspectives
            </span>

            <div className="flex items-center gap-2">

              {/* Autoplay control */}
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? "Play autoplay" : "Pause autoplay"}
                className="flex h-10 w-10 items-center justify-center text-[#17191B]/60 transition hover:text-[#F0643B]"
              >
                {paused ? (
                  <Play size={16} />
                ) : (
                  <Pause size={16} />
                )}
              </button>

              <button
                type="button"
                onClick={() => changeClient(-1)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#17191B]/25 transition hover:bg-[#17191B] hover:text-white"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                onClick={() => changeClient(1)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17191B] text-white transition hover:bg-[#F0643B] hover:text-[#17191B]"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* Icon-based service navigation */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-4">

            {clients.map((client, index) => {
              const Icon = client.icon;
              const isActive = active === index;

              return (
                <button
                  key={client.service}
                  type="button"
                  onClick={() => selectClient(index)}
                  aria-pressed={isActive}
                  className="group relative overflow-hidden border-t border-[#17191B]/20 py-5 text-left"
                >
                  {/* Automatic progress line */}
                  <span className="absolute left-0 top-0 h-[3px] w-full">
                    {isActive && (
                      <motion.span
                        className="block h-full origin-left bg-[#F0643B]"
                        animate={{
                          scaleX: Math.max(progress / 100, 0.025),
                        }}
                        transition={{
                          duration: 0.1,
                          ease: "linear",
                        }}
                      />
                    )}
                  </span>

                  <div className="flex items-center gap-3">

                    {/* Service icon */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.08 : 1,
                      }}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isActive
                          ? "border-[#F0643B] bg-[#F0643B] text-[#17191B]"
                          : "border-[#17191B]/20 text-[#17191B]/55 group-hover:border-[#F0643B] group-hover:text-[#F0643B]"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.6} />
                    </motion.div>

                    {/* Service label */}
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] text-[#17191B]/45">
                        / {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`mt-1 block text-xs leading-snug sm:text-sm ${
                          isActive
                            ? "font-semibold text-[#17191B]"
                            : "text-[#17191B]/55 group-hover:text-[#17191B]"
                        }`}
                      >
                        {client.service}
                      </span>
                    </div>

                  </div>
                </button>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}