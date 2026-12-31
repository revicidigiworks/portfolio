
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Palette,
  Server,
} from "lucide-react";

import profile from "../assets/images/profile.png";
import { usePreferences } from "../context/PreferencesContext";

const expertise = [
  {
    icon: Server,
    title: {
      en: "IT Support & Infrastructure",
      id: "IT Support & Infrastruktur",
    },
    description: {
      en: "Technical Support, Hardware & Systems",
      id: "Dukungan Teknis, Hardware & Sistem",
    },
    color: "text-cyan-500 dark:text-cyan-400",
    background: "bg-cyan-500/10 dark:bg-cyan-400/10",
    featured: true,
  },
  {
    icon: Code2,
    title: {
      en: "Software Development",
      id: "Software Development",
    },
    description: {
      en: "Web Applications & Digital Solutions",
      id: "Aplikasi Web & Solusi Digital",
    },
    color: "text-blue-500 dark:text-blue-400",
    background: "bg-blue-500/10 dark:bg-blue-400/10",
  },
  {
    icon: Palette,
    title: {
      en: "Graphic Design",
      id: "Desain Grafis",
    },
    description: {
      en: "Visual Design & Brand Communication",
      id: "Desain Visual & Komunikasi Brand",
    },
    color: "text-indigo-500 dark:text-indigo-400",
    background: "bg-indigo-500/10 dark:bg-indigo-400/10",
  },
];

export default function Hero() {
  const { language, theme } = usePreferences();

  const isDark = theme === "dark";
  const cardRef = useRef(null);
  const lightRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const content = {
    en: {
      identity: "IT & Digital Technology Professional",
      portfolio: "Professional Portfolio",
      role: "IT & Digital Technology",
      description:
        "Working across IT support, infrastructure, and software development, with a background in graphic design. Focused on solving technical problems and building practical digital solutions.",
      projects: "Explore Projects",
      contact: "Contact Me",
    },
    id: {
      identity: "Profesional IT & Teknologi Digital",
      portfolio: "Portofolio Profesional",
      role: "IT & Teknologi Digital",
      description:
        "Berpengalaman di bidang IT support, infrastruktur, dan pengembangan perangkat lunak, dengan latar belakang desain grafis. Berfokus pada penyelesaian masalah teknis dan pengembangan solusi digital yang praktis.",
      projects: "Lihat Proyek",
      contact: "Hubungi Saya",
    },
  };

  const t = content[language] || content.en;

  /* ================= PROFILE INTERACTION ================= */

  const handleMove = (event) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;

    const card = cardRef.current;
    const light = lightRef.current;

    if (!card || !light) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 6;
    const rotateX = (y / rect.height - 0.5) * -6;

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale3d(1.015, 1.015, 1.015)
    `;

    // Warm yellow spotlight, restricted to the photo.
    light.style.background = `
      radial-gradient(
        circle 170px at ${x}px ${y}px,
        rgba(255, 218, 130, 0.38) 0%,
        rgba(255, 190, 90, 0.17) 35%,
        rgba(255, 175, 70, 0.05) 60%,
        transparent 100%
      )
    `;

    light.style.opacity = "1";
  };

  const resetCard = () => {
    if (!cardRef.current || !lightRef.current) return;

    cardRef.current.style.transform = `
      perspective(1200px)
      rotateX(0deg)
      rotateY(0deg)
      scale3d(1, 1, 1)
    `;

    lightRef.current.style.opacity = "0";
  };

  return (
    <section
      id="hero"
      className={`relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 ${
        isDark
          ? "bg-neutral-950 text-white"
          : "bg-neutral-50 text-neutral-950"
      }`}
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-[radial-gradient(650px_at_50%_50%,rgba(255,255,255,0.025),transparent_65%)]"
              : "bg-[radial-gradient(650px_at_50%_50%,rgba(8,145,178,0.045),transparent_65%)]"
          }`}
        />

        <div className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.08] blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-blue-600/[0.09] blur-[130px]" />

        <div
          className={`absolute inset-0 bg-[linear-gradient(rgba(115,115,115,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(115,115,115,0.6)_1px,transparent_1px)] bg-[size:55px_55px] ${
            isDark ? "opacity-[0.025]" : "opacity-[0.045]"
          }`}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

          {/* PROFILE */}

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="order-1 flex justify-center lg:order-2"
          >
            <div className="relative">

              {/* DECORATIVE FRAME */}

              <div
                className={`absolute -inset-4 rounded-[34px] border ${
                  isDark
                    ? "border-neutral-400/20"
                    : "border-neutral-400/30"
                } motion-safe:animate-spin`}
                style={{
                  animationDuration: "90s",
                  animationTimingFunction: "linear",
                }}
              />

              <div className="absolute -inset-2 rounded-[30px] border border-cyan-400/20" />

              {/* PROFILE IMAGE AND INTERACTION */}

              <div
                ref={cardRef}
                onPointerMove={handleMove}
                onPointerLeave={resetCard}
                className="relative will-change-transform"
                style={{
                  transition: prefersReducedMotion
                    ? "none"
                    : "transform 220ms ease-out",
                }}
              >
                <div className="relative rounded-[27px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 p-[2px] shadow-[0_20px_80px_rgba(59,130,246,0.18)]">
                  <div className="relative overflow-hidden rounded-[25px] bg-neutral-900">

                    <img
                      src={profile}
                      alt="Muhammad Rafli Tawil"
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-[4/5] w-[255px] object-cover sm:w-[295px] md:w-[325px] lg:w-[355px]"
                    />

                    {/* WARM SPOTLIGHT */}

                    <div
                      ref={lightRef}
                      className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-200"
                    />

                  </div>
                </div>
              </div>

              {/* PROFILE CAPTION */}

              <div
                className={`absolute -bottom-5 left-1/2 z-10 w-max -translate-x-1/2 rounded-2xl border px-5 py-3 text-center shadow-xl backdrop-blur-xl ${
                  isDark
                    ? "border-white/10 bg-neutral-900/95"
                    : "border-neutral-200 bg-white/95"
                }`}
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-500 dark:text-cyan-400">
                  {t.portfolio}
                </p>

                <p
                  className={`mt-1 text-sm font-semibold ${
                    isDark ? "text-white" : "text-neutral-900"
                  }`}
                >
                  {t.role}
                </p>
              </div>

              {/* GLOW */}

              <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-cyan-500/20 blur-[85px]" />
            </div>
          </motion.div>

          {/* MAIN CONTENT */}

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 text-center lg:order-1 lg:text-left"
          >

            {/* PROFESSIONAL IDENTITY */}

            <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-cyan-500 dark:bg-cyan-400" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400 sm:text-xs">
                {t.identity}
              </span>
            </div>

            {/* NAME */}

            <h1
              className={`text-[2.65rem] font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem] ${
                isDark ? "text-white" : "text-neutral-950"
              }`}
            >
              Muhammad

              <span className="mt-1 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Rafli Tawil.
              </span>
            </h1>

            {/* DESCRIPTION */}

            <p
              className={`mx-auto mt-6 max-w-xl text-sm leading-[1.9] sm:text-base lg:mx-0 ${
                isDark ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              {t.description}
            </p>

            {/* EXPERTISE */}

            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
              {expertise.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title.en}
                    className={`rounded-2xl border p-4 transition-colors duration-300 ${
                      item.featured
                        ? isDark
                          ? "border-cyan-400/20 bg-cyan-400/[0.055]"
                          : "border-cyan-500/25 bg-cyan-500/[0.055]"
                        : isDark
                          ? "border-white/[0.07] bg-white/[0.025] hover:border-white/15"
                          : "border-neutral-200 bg-white/70 hover:border-neutral-300"
                    }`}
                  >
                    <div
                      className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${item.background} ${item.color}`}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <h2
                      className={`text-xs font-semibold leading-relaxed sm:text-[13px] ${
                        isDark ? "text-white" : "text-neutral-900"
                      }`}
                    >
                      {item.title[language] || item.title.en}
                    </h2>

                    <p
                      className={`mt-1 text-[10px] leading-relaxed sm:text-[11px] ${
                        isDark ? "text-neutral-500" : "text-neutral-500"
                      }`}
                    >
                      {item.description[language] || item.description.en}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-neutral-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 hover:text-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-cyan-400 sm:px-6"
              >
                {t.projects}

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                className={`inline-flex h-12 items-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors sm:px-6 ${
                  isDark
                    ? "border-white/15 bg-white/[0.035] text-white hover:border-white/25 hover:bg-white/[0.08]"
                    : "border-neutral-300 bg-white/70 text-neutral-800 hover:border-neutral-400 hover:bg-white"
                }`}
              >
                {t.contact}

                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
