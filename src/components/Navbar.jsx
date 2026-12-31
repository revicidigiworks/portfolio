
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  BriefcaseBusiness,
  Sun,
  Moon,
} from "lucide-react";

import logo from "../assets/images/revici.webp";
import { usePreferences } from "../context/PreferencesContext";

const navLinks = [
  { id: "hero", en: "Home", idLabel: "Beranda" },
  { id: "about", en: "About", idLabel: "Tentang" },
  { id: "experience", en: "Experience", idLabel: "Pengalaman" },
  { id: "skills", en: "Skills", idLabel: "Keahlian" },
  { id: "projects", en: "Projects", idLabel: "Proyek" },
  { id: "contact", en: "Contact", idLabel: "Kontak" },
];

export default function Navbar() {
  const { language, theme, toggleLanguage, toggleTheme } =
    usePreferences();

  const isDark = theme === "dark";

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setOpen(false);

  const navText = (link) =>
    language === "id" ? link.idLabel : link.en;

  // Track active section
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Navbar scroll appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (open) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Language and theme controls
  const PreferenceControls = () => (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={
          language === "en"
            ? "Switch language to Indonesian"
            : "Switch language to English"
        }
        className={`flex h-10 min-w-10 items-center justify-center rounded-xl border px-2.5 text-[11px] font-bold tracking-wide transition ${
          isDark
            ? "border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/10 hover:text-white"
            : "border-white/25 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        {language === "en" ? "EN" : "ID"}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          isDark ? "Switch to light mode" : "Switch to dark mode"
        }
        title={isDark ? "Light Mode" : "Dark Mode"}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
          isDark
            ? "border-white/10 bg-white/[0.04] text-amber-300 hover:bg-white/10"
            : "border-white/25 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        {isDark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </div>
  );

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed inset-x-0 top-0 z-[999] px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "py-3" : "py-5"
        }`}
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl">
          <div
            className={`relative rounded-2xl border transition-all duration-300 ${
              isDark
                ? scrolled
                  ? "border-white/[0.10] bg-neutral-950/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
                  : "border-white/[0.07] bg-neutral-950/45 backdrop-blur-xl"
                : scrolled
                  ? "border-blue-300/30 bg-gradient-to-r from-cyan-500/90 via-blue-500/90 to-indigo-500/90 shadow-[0_12px_40px_rgba(59,130,246,0.18)] backdrop-blur-2xl"
                  : "border-blue-300/30 bg-gradient-to-r from-cyan-500/85 via-blue-500/85 to-indigo-500/85 backdrop-blur-xl"
            }`}
          >
            <div className="flex h-[66px] items-center justify-between px-4 sm:px-6">
              {/* BRAND */}
              <a
                href="#hero"
                onClick={closeMenu}
                aria-label="MASRAPDEV - Home"
                className="group flex shrink-0 items-center gap-3"
              >
                <img
                  src={logo}
                  alt="MASRAPDEV logo"
                  className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />

                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-semibold tracking-wide text-white">
                    MASRAPDEV
                  </p>

                  <p
                    className={`mt-1 text-[10px] ${
                      isDark ? "text-white/40" : "text-white/70"
                    }`}
                  >
                    IT & Digital Technology
                  </p>
                </div>
              </a>

              {/* DESKTOP NAVIGATION */}
              <div className="hidden items-center gap-1 lg:flex">
                {navLinks.map((link) => {
                  const isActive = active === link.id;

                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={
                        isActive ? "location" : undefined
                      }
                      className={`relative flex h-10 items-center rounded-xl px-3.5 text-xs font-medium transition-all duration-200 xl:px-4 xl:text-sm ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "text-white/70 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      {navText(link)}

                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          className="absolute inset-0 rounded-xl border border-white/30"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex items-center gap-2.5">
                <div className="hidden lg:block">
                  <PreferenceControls />
                </div>

                <a
                  href="#contact"
                  className={`hidden h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition md:flex ${
                    isDark
                      ? "bg-white text-neutral-950 hover:bg-cyan-400"
                      : "bg-white text-blue-700 hover:bg-neutral-100"
                  }`}
                >
                  <BriefcaseBusiness size={14} />
                  {language === "id" ? "Hubungi Saya" : "Let's Connect"}
                  <ArrowUpRight size={14} />
                </a>

                {/* MOBILE MENU BUTTON */}
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={open}
                  aria-controls="mobile-navigation"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/[0.10] text-white transition hover:bg-white/20 lg:hidden"
                >
                  <Menu size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[1000] cursor-default bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.aside
              id="mobile-navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 240,
              }}
              className={`fixed inset-y-0 right-0 z-[1001] flex w-[85%] max-w-[360px] flex-col border-l shadow-2xl ${
                isDark
                  ? "border-white/10 bg-neutral-950"
                  : "border-white/20 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500"
              }`}
              aria-label="Mobile navigation"
            >
              {/* Drawer header */}
              <div
                className={`flex h-[76px] shrink-0 items-center justify-between border-b px-5 ${
                  isDark
                    ? "border-white/[0.07]"
                    : "border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="MASRAPDEV logo"
                    className="h-8 w-auto object-contain"
                  />

                  <div className="leading-tight">
                    <p className="text-xs font-semibold tracking-wide text-white">
                      MASRAPDEV
                    </p>

                    <p
                      className={`mt-1 text-[10px] ${
                        isDark ? "text-white/40" : "text-white/70"
                      }`}
                    >
                      IT & Digital Technology
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/[0.08] text-white/80 transition hover:bg-white/20 hover:text-white"
                >
                  <X size={19} />
                </button>
              </div>

              {/* Drawer links */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <p
                  className={`mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    isDark ? "text-white/30" : "text-white/60"
                  }`}
                >
                  {language === "id" ? "Navigasi" : "Navigation"}
                </p>

                <div className="space-y-1.5">
                  {navLinks.map((link, index) => {
                    const isActive = active === link.id;

                    return (
                      <motion.a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={closeMenu}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.035,
                          duration: 0.2,
                        }}
                        aria-current={
                          isActive ? "location" : undefined
                        }
                        className={`flex min-h-12 items-center justify-between rounded-xl border px-4 text-sm font-medium transition ${
                          isActive
                            ? "border-white/30 bg-white/15 text-white"
                            : isDark
                              ? "border-transparent text-white/55 hover:bg-white/[0.04] hover:text-white"
                              : "border-transparent text-white/75 hover:bg-white/[0.10] hover:text-white"
                        }`}
                      >
                        {navText(link)}

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Drawer footer */}
              <div
                className={`shrink-0 border-t p-5 ${
                  isDark
                    ? "border-white/[0.07]"
                    : "border-white/20"
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`text-xs font-medium ${
                      isDark ? "text-white/50" : "text-white/70"
                    }`}
                  >
                    {language === "id" ? "Preferensi" : "Preferences"}
                  </span>

                  <PreferenceControls />
                </div>

                <a
                  href="#contact"
                  onClick={closeMenu}
                  className={`flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${
                    isDark
                      ? "bg-white text-neutral-950 hover:bg-cyan-400"
                      : "bg-white text-blue-700 hover:bg-neutral-100"
                  }`}
                >
                  <BriefcaseBusiness size={16} />
                  {language === "id" ? "Hubungi Saya" : "Let's Connect"}
                  <ArrowUpRight size={15} />
                </a>

                <p
                  className={`mt-4 text-center text-[10px] ${
                    isDark ? "text-white/25" : "text-white/60"
                  }`}
                >
                  IT & Digital Technology Professional
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
