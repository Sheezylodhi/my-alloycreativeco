
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  UserRound,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-[100] w-full border-b border-[var(--theme-border)] bg-[var(--theme-bg)]/95 text-[var(--theme-ink)] backdrop-blur-xl transition-colors duration-300">
        {/* MAIN NAVBAR */}
        <div className="mx-auto flex h-[76px] w-full max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:h-[92px] lg:px-12 xl:px-14 2xl:px-16">

          {/* BRAND */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Alloy Creative Co. Home"
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="relative flex h-[49px] w-[42px] items-center justify-center">
              <span className="font-serif text-[58px] font-bold italic leading-none tracking-[-9px] text-[var(--theme-ink)] transition-colors duration-300 group-hover:text-[var(--theme-accent)]">
                A
              </span>
            </span>

            <span className="flex flex-col pt-1">
              <span className="text-[19px] font-semibold leading-none tracking-[3.5px] text-[var(--theme-ink)] sm:text-[21px]">
                ALLOY
              </span>

              <span className="mt-[7px] text-[8px] font-medium tracking-[3.7px] text-[var(--theme-muted)]">
                CREATIVE CO.
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-3 text-[13px] font-medium tracking-[0.15px] transition-colors duration-300 2xl:text-[14px] ${
                    active
                      ? "text-[var(--theme-accent)]"
                      : "text-[var(--theme-ink)] hover:text-[var(--theme-accent)]"
                  }`}
                >
                  {link.label}

                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[var(--theme-accent)] transition-all duration-300 ${
                      active
                        ? "scale-100 opacity-100"
                        : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-3 xl:flex">

            {/* LOGIN */}
            <Link
              href="/client-portal"
              className="group flex items-center gap-2 rounded-full border border-[var(--theme-border-strong)] px-5 py-3 text-[12px] font-semibold tracking-wide text-[var(--theme-ink)] transition-all duration-300 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-accent)]"
            >
              <UserRound size={15} strokeWidth={1.8} />
              Login
            </Link>

            {/* LET'S TALK */}
            <Link
              href="/contact"
              className="group flex shrink-0 items-center gap-4 rounded-full bg-[var(--theme-dark)] py-2 pl-6 pr-2 text-[13px] font-semibold tracking-wide !text-white transition-all duration-300 hover:bg-[var(--theme-accent)] hover:!text-[var(--theme-accent-contrast)]"
            >
              Let's Talk

              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[var(--theme-dark)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </span>
            </Link>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex items-center gap-2.5 xl:hidden">

            {/* MOBILE LOGIN */}
            <Link
              href="/client-portal"
              aria-label="Client portal login"
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--theme-border-strong)] px-3.5 text-[11px] font-semibold text-[var(--theme-ink)] transition-colors duration-300 hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-accent)] sm:px-4 sm:text-[12px]"
            >
              <UserRound size={15} />
              Login
            </Link>

            {/* MENU BUTTON */}
            <button
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-full bg-[var(--theme-dark)] text-white transition-colors duration-300 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {open ? <X size={22} /> : <Menu size={23} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER + OVERLAY */}
      <AnimatePresence>
        {open && (
          <>
            {/* DARK OVERLAY */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[110] cursor-default bg-black/55 backdrop-blur-[3px] xl:hidden"
            />

            {/* SLIDING DRAWER */}
            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Alloy navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 32,
                mass: 0.8,
              }}
              className="fixed right-0 top-0 z-[120] flex h-[100dvh] w-[min(88vw,420px)] flex-col overflow-y-auto bg-[var(--theme-bg)] text-[var(--theme-ink)] shadow-[-20px_0_60px_rgba(0,0,0,0.18)] xl:hidden"
            >
              {/* DRAWER HEADER */}
              <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[var(--theme-border)] px-6 sm:h-[84px] sm:px-8">

                <Link
                  href="/"
                  onClick={closeMenu}
                  className="flex items-center gap-2.5"
                >
                  <span className="font-serif text-[43px] font-bold italic leading-none tracking-[-7px]">
                    A
                  </span>

                  <span className="flex flex-col">
                    <span className="text-[16px] font-semibold tracking-[3px]">
                      ALLOY
                    </span>

                    <span className="mt-1 text-[7px] tracking-[3px] text-[var(--theme-muted)]">
                      CREATIVE CO.
                    </span>
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[var(--theme-dark)] text-white transition-colors duration-300 hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)]"
                >
                  <X size={21} />
                </button>
              </div>

              {/* DRAWER CONTENT */}
              <div className="flex flex-1 flex-col px-6 pb-8 pt-8 sm:px-9">

                <div className="mb-6 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[var(--theme-accent)]">
                    Explore Alloy
                  </span>

                  <span className="text-[10px] tracking-[1px] text-[var(--theme-muted)]">
                    MENU / 2026
                  </span>
                </div>

                {/* NAVIGATION LINKS */}
                <nav aria-label="Mobile navigation">
                  <div className="flex flex-col">
                    {links.map((link, index) => {
                      const active = isActive(link.href);

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className="group flex min-h-[65px] items-center justify-between border-b border-[var(--theme-border)] py-3"
                        >
                          <span className="flex items-center gap-5">
                            <span className="w-6 text-[11px] font-medium tabular-nums text-[var(--theme-accent)]">
                              0{index + 1}
                            </span>

                            <span
                              className={`text-[20px] font-medium tracking-[-0.5px] transition-colors duration-300 sm:text-[22px] ${
                                active
                                  ? "text-[var(--theme-accent)]"
                                  : "text-[var(--theme-ink)] group-hover:text-[var(--theme-accent)]"
                              }`}
                            >
                              {link.label}
                            </span>
                          </span>

                          <ArrowUpRight
                            size={19}
                            strokeWidth={1.6}
                            className={`transition-all duration-300 ${
                              active
                                ? "translate-x-0 text-[var(--theme-accent)]"
                                : "-translate-x-1 text-[var(--theme-muted)] opacity-60 group-hover:translate-x-0 group-hover:text-[var(--theme-accent)] group-hover:opacity-100"
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </nav>

                {/* BOTTOM ACTIONS */}
                <div className="mt-auto pt-9">

                  {/* CLIENT LOGIN */}
                  <Link
                    href="/client-portal"
                    onClick={closeMenu}
                    className="mb-3 flex min-h-[54px] items-center justify-between rounded-full border border-[var(--theme-border-strong)] px-6 text-[13px] font-semibold text-[var(--theme-ink)] transition-colors duration-300 hover:bg-[var(--theme-bg-alt)]"
                  >
                    <span className="flex items-center gap-3">
                      <UserRound size={17} />
                      Client Portal Login
                    </span>

                    <ArrowUpRight size={18} />
                  </Link>

                  {/* CONTACT CTA */}
                  <Link
                    href="/contact"
                    onClick={closeMenu}
                    className="group flex min-h-[58px] items-center justify-between rounded-full bg-[var(--theme-dark)] px-6 text-[13px] font-semibold tracking-wide !text-white transition-colors duration-300 hover:bg-[var(--theme-accent)] hover:!text-[var(--theme-accent-contrast)]"
                  >
                    Let's Talk About Your Project

                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[var(--theme-dark)] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>

                  <p className="mt-7 text-center text-[9px] font-medium tracking-[2px] text-[var(--theme-muted)]">
                    CREATIVE THINKING. THOUGHTFUL EXECUTION.
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
