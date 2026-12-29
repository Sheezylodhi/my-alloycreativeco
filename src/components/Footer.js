"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Globe2,
} from "lucide-react";

// ================= SOCIAL ICONS =================

function SocialIcon({ name, size = 18 }) {
  if (name === "Instagram") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M5.3 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5h3.8V21H3.4V9.5Zm6.3 0h3.6v1.6h.1c.5-1 1.8-1.9 3.7-1.9 3.9 0 4.6 2.4 4.6 5.6V21h-3.8v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.7V9.5Z" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M14 21v-8h2.7l.4-3.2H14V7.7c0-.9.3-1.5 1.6-1.5h1.7V3.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8V13h2.6v8H14Z" />
      </svg>
    );
  }

  return null;
}

// ================= NAVIGATION =================

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Selected Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

const services = [
  {
    label: "Embroidery Digitizing",
    href: "/services/embroidery-digitizing",
  },
  {
    label: "Vector Artwork",
    href: "/services/vector-art",
  },
  {
    label: "Custom Patches",
    href: "/services",
  },
  {
    label: "Web Development",
    href: "/services",
  },
  {
    label: "Software Development",
    href: "/services",
  },
  {
    label: "UI/UX Design",
    href: "/services",
  },
];

// Replace with your actual social profile URLs.
const socials = [
  {
    name: "Instagram",
    href: "",
  },
  {
    name: "LinkedIn",
    href: "",
  },
  {
    name: "Facebook",
    href: "",
  },
];

// Keep only payment methods you actually accept.
const payments = [
  "PayPal",
  "VISA",
  "Mastercard",
  "Amex",
];

// ================= PAYMENT LOGOS =================

function PaymentLogo({ name }) {
  return (
    <div className="flex h-10 min-w-[70px] items-center justify-center rounded-md bg-white px-3">
      {name === "PayPal" && (
        <span className="text-base font-bold italic tracking-tight text-[#003087]">
          PayPal
        </span>
      )}

      {name === "VISA" && (
        <span className="text-lg font-black italic tracking-tight text-[#1434CB]">
          VISA
        </span>
      )}

      {name === "Mastercard" && (
        <svg
          width="43"
          height="28"
          viewBox="0 0 44 28"
          role="img"
          aria-label="Mastercard"
        >
          <circle cx="16" cy="14" r="12" fill="#EB001B" />
          <circle
            cx="28"
            cy="14"
            r="12"
            fill="#F79E1B"
            fillOpacity="0.9"
          />
        </svg>
      )}

      {name === "Amex" && (
        <span className="rounded-sm bg-[#006FCF] px-1.5 py-1 text-xs font-black tracking-tight text-white">
          AMEX
        </span>
      )}
    </div>
  );
}

// ================= FOOTER =================

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#17191B] text-white">

      {/* Signature top border */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#F0643B] via-[#F0643B] to-transparent" />

      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#F0643B]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* PROJECT CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 py-14 md:flex-row md:items-center lg:py-20">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F0643B]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A7ADB1]">
                Have a project in mind?
              </span>
            </div>

            <h2 className="max-w-[700px] text-3xl font-medium leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Let’s build something
              <span className="text-[#F0643B]">
                {" "}remarkable.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-8 rounded-full bg-[#F0643B] px-7 py-4 font-semibold text-[#17191B] transition-all duration-300 hover:bg-white"
          >
            Start a Project

            <ArrowUpRight
              size={21}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* FOOTER MAIN */}
        <div className="grid gap-10 border-b border-white/15 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-10 lg:py-16">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-3xl font-semibold tracking-[-0.06em]"
            >
              Alloy<span className="text-[#F0643B]">.</span>
            </Link>

            <p className="mt-4 max-w-[290px] text-sm leading-7 text-[#A7ADB1]">
              Creative production, digital engineering and custom
              solutions for ambitious brands worldwide.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-[#A7ADB1]">
              <Globe2 size={16} className="text-[#F0643B]" />
              Working worldwide
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0643B]">
              Explore
            </h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A7ADB1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0643B]">
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A7ADB1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact and social */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0643B]">
              Connect
            </h3>

            <a
              href="mailto:hello@alloycreativeco.com"
              className="group flex items-center gap-2 text-sm text-[#A7ADB1] transition-colors hover:text-white"
            >
              <Mail size={16} />
              Email us
              <ArrowUpRight size={14} />
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              {socials
                .filter((social) => social.href)
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#A7ADB1] transition-all duration-300 hover:border-[#F0643B] hover:bg-[#F0643B] hover:text-[#17191B]"
                  >
                    <SocialIcon name={social.name} size={18} />
                  </a>
                ))}
            </div>
          </div>

        </div>

        {/* PAYMENT METHODS */}
        <div className="flex flex-col gap-5 border-b border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A7ADB1]">
              Payment Methods
            </p>

            <p className="mt-1 text-xs text-[#A7ADB1]">
              International payments
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {payments.map((payment) => (
              <PaymentLogo key={payment} name={payment} />
            ))}
          </div>

        </div>

        {/* SIGNATURE TYPOGRAPHY */}
        <div className="relative overflow-hidden pt-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            aria-hidden="true"
            className="select-none text-center font-bold leading-[0.75] tracking-[-0.075em]"
          >
            <span className="block bg-gradient-to-b from-[#A7ADB1] via-[#62696E] to-[#292E32] bg-clip-text text-[23vw] text-transparent lg:text-[clamp(150px,20vw,290px)]">
              ALLOY<span className="text-[#F0643B]">.</span>
            </span>
          </motion.div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-4 flex flex-col items-start justify-between gap-4 border-t border-white/15 py-5 sm:flex-row sm:items-center">

          <p className="text-xs text-[#A7ADB1]">
            © {year} Alloy Creative Co. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">

            <Link
              href="/privacy-policy"
              className="text-xs text-[#A7ADB1] transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-[#A7ADB1] transition hover:text-white"
            >
              Terms
            </Link>

            <button
              type="button"
              onClick={backToTop}
              aria-label="Back to top"
              className="group flex items-center gap-2 text-xs text-[#A7ADB1] transition hover:text-[#F0643B]"
            >
              Back to top

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition group-hover:border-[#F0643B]">
                <ArrowUp size={15} />
              </span>
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}