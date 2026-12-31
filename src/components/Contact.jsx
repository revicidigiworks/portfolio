
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { usePreferences } from "../context/PreferencesContext";

/* ================= ICONS ================= */

const Icons = {
  Chat: ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
    </svg>
  ),

  External: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  ),

  Close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  ),

  Mail: () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),

  Github: () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
    </svg>
  ),

  Linkedin: () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),

  WhatsApp: () => (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
      <path d="M12.04 2a9.91 9.91 0 0 0-8.49 15.03L2.24 22l5.12-1.34A10 10 0 1 0 12.04 2Zm0 18.18a8.17 8.17 0 0 1-4.17-1.14l-.3-.18-3.04.8.81-2.96-.2-.31a8.17 8.17 0 1 1 6.9 3.79Zm4.48-6.12c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.11-.52.11-.11.25-.29.37-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09 0 1.23.9 2.42 1.02 2.59.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.52.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.15-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  ),

  Instagram: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),

  TikTok: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 1 1 2.9-2.9c0-.25-.03-.49-.08-.72v-3.52a6.36 6.36 0 1 0 3.53 5.7V9.15a8.16 8.16 0 0 0 4.77 1.52V7.23c-.34 0-.67-.03-1-.09Z" />
    </svg>
  ),

  Facebook: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 22v-8.2h2.8l.42-3.2H13.5V8.56c0-.93.26-1.56 1.6-1.56h1.71V4.14A22.7 22.7 0 0 0 14.32 4c-2.47 0-4.16 1.51-4.16 4.28v2.32H7.37v3.2h2.79V22h3.34Z" />
    </svg>
  ),
};

/* ================= CONTACT DATA ================= */

const contacts = [
  {
    label: "Email",
    value: "muhammadrafli.tawil@gmail.com",
    href: "mailto:muhammadrafli.tawil@gmail.com",
    icon: Icons.Mail,
  },
  {
    label: "GitHub",
    value: "github.com/masrapdev",
    href: "https://github.com/masrapdev",
    icon: Icons.Github,
  },
  {
    label: "LinkedIn",
    value: "Muhammad Rafli Tawil",
    href: "https://www.linkedin.com/in/muhammad-rafli-tawil-532288367/",
    icon: Icons.Linkedin,
  },
];

const socials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/6287873614988",
    icon: Icons.WhatsApp,
    color: "hover:text-green-400",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rftawil/",
    icon: Icons.Instagram,
    color: "hover:text-pink-400",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@rftawil",
    icon: Icons.TikTok,
    color: "hover:text-cyan-300",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/search/top/?q=Muhammad%20Rafli%20Tawil",
    icon: Icons.Facebook,
    color: "hover:text-blue-400",
  },
];

/* ================= TRANSLATIONS ================= */

const translations = {
  en: {
    label: "Contact",
    heading: "Let's Build Something",
    highlight: "Meaningful.",
    description:
      "Open for freelance projects, professional collaborations, and full-time opportunities. Let's discuss how we can create something valuable together.",
    menuTitle: "Connect Beyond Work",
    menuDescription: "Find me across these platforms.",
    connect: "Connect with Me",
    close: "Close",
    closeLabel: "Close social links",
    openLabel: "Connect with me",
  },
  id: {
    label: "Kontak",
    heading: "Mari Bangun Sesuatu yang",
    highlight: "Bermakna.",
    description:
      "Terbuka untuk proyek freelance, kolaborasi profesional, dan peluang kerja full-time. Mari diskusikan bagaimana kita bisa menciptakan sesuatu yang bernilai bersama.",
    menuTitle: "Terhubung Lebih Lanjut",
    menuDescription: "Temukan saya melalui platform berikut.",
    connect: "Hubungi Saya",
    close: "Tutup",
    closeLabel: "Tutup tautan media sosial",
    openLabel: "Hubungi saya",
  },
};

/* ================= CONTACT COMPONENT ================= */

export default function Contact() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { language, theme } = usePreferences();

  const t = translations[language] || translations.en;
  const isDark = theme === "dark";

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const revealTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: "easeOut" };

  const sectionTheme = isDark
    ? "bg-neutral-950 text-white"
    : "bg-neutral-50 text-neutral-950";

  const cardTheme = isDark
    ? "border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.045]"
    : "border-neutral-200 bg-white hover:bg-neutral-100";

  const headingText = isDark
    ? "text-neutral-400"
    : "text-neutral-600";

  const cardLabel = isDark
    ? "text-neutral-500"
    : "text-neutral-500";

  const cardValue = isDark
    ? "text-neutral-200 group-hover:text-white"
    : "text-neutral-800 group-hover:text-cyan-700";

  const floatingButton = isDark
    ? "border-white/10 bg-neutral-900/90 text-white shadow-black/40 hover:border-cyan-400/40 hover:bg-neutral-800"
    : "border-neutral-200 bg-white/95 text-neutral-900 shadow-neutral-300/50 hover:border-cyan-500/40 hover:bg-neutral-50";

  const menuTheme = isDark
    ? "border-white/10 bg-neutral-950/95"
    : "border-neutral-200 bg-white/95";

  const menuText = isDark
    ? "text-white"
    : "text-neutral-900";

  const menuMuted = isDark
    ? "text-neutral-500"
    : "text-neutral-500";

  return (
    <section
      id="contact"
      className={`relative overflow-hidden px-4 py-20 sm:py-24 lg:py-28 ${sectionTheme}`}
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.07] blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-400/[0.06] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={revealTransition}
          className="mb-10 max-w-2xl sm:mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-9 bg-gradient-to-r from-cyan-400 to-transparent" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-500">
              {t.label}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {t.heading}{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {t.highlight}
            </span>
          </h2>

          <p className={`mt-5 max-w-xl text-sm leading-7 sm:text-base ${headingText}`}>
            {t.description}
          </p>
        </motion.div>

        {/* CONTACT CARDS */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact, index) => {
            const ContactIcon = contact.icon;
            const isEmail = contact.href.startsWith("mailto:");

            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  ...revealTransition,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`group flex min-w-0 items-center justify-between gap-4 rounded-xl border p-5 transition-colors duration-300 hover:border-cyan-400/30 sm:p-6 ${cardTheme}`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/[0.08] text-cyan-500 transition-colors group-hover:bg-cyan-400/15">
                    <ContactIcon />
                  </div>

                  <div className="min-w-0">
                    <p className={`mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${cardLabel}`}>
                      {contact.label}
                    </p>

                    <p className={`break-all text-sm font-medium transition-colors ${cardValue}`}>
                      {contact.value}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-neutral-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-500">
                  <Icons.External />
                </span>
              </motion.a>
            );
          })}
        </div>

        {/* FLOATING CONNECT CTA */}

        <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7 lg:bottom-9 lg:right-9">

          {/* SOCIAL MENU */}

          <AnimatePresence>
            {open && (
              <motion.div
                id="social-connect-menu"
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 15,
                  scale: shouldReduceMotion ? 1 : 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 10,
                  scale: shouldReduceMotion ? 1 : 0.95,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.2,
                }}
                className={`mb-1 w-[250px] overflow-hidden rounded-2xl border p-3 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:w-[270px] ${menuTheme}`}
              >
                <div className={`mb-3 border-b px-2 pb-3 ${isDark ? "border-white/[0.08]" : "border-neutral-200"}`}>
                  <p className={`text-sm font-semibold ${menuText}`}>
                    {t.menuTitle}
                  </p>

                  <p className={`mt-1 text-xs leading-relaxed ${menuMuted}`}>
                    {t.menuDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  {socials.map((social, index) => {
                    const SocialIcon = social.icon;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${social.name}`}
                        initial={{
                          opacity: 0,
                          x: shouldReduceMotion ? 0 : 8,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.2,
                          delay: shouldReduceMotion ? 0 : index * 0.04,
                        }}
                        whileHover={
                          shouldReduceMotion ? undefined : { x: 3 }
                        }
                        className={`group flex items-center justify-between rounded-xl px-3 py-3 transition-colors hover:bg-neutral-500/[0.08] ${
                          isDark ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-neutral-950"
                        } ${social.color}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-500/[0.08] text-current transition-colors">
                            <SocialIcon />
                          </span>

                          <span className="text-sm font-medium">
                            {social.name}
                          </span>
                        </span>

                        <Icons.External size={15} />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MAIN BUTTON */}

          <motion.button
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            aria-expanded={open}
            aria-label={open ? t.closeLabel : t.openLabel}
            aria-controls="social-connect-menu"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className={`relative flex items-center gap-3 overflow-hidden rounded-xl border px-5 py-3.5 font-semibold shadow-2xl transition-all duration-300 sm:px-6 sm:py-4 ${
              open
                ? "border-white bg-white text-neutral-950 shadow-white/10"
                : floatingButton
            }`}
          >
            {!open && !shouldReduceMotion && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "linear",
                  repeatDelay: 2,
                }}
                className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
              />
            )}

            <span className="relative z-10 flex h-5 w-5 items-center justify-center">
              <AnimatePresence mode="wait">
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Icons.Close />
                  </motion.span>
                ) : (
                  <motion.span
                    key="chat"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Icons.Chat />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>

            <span className="relative z-10 text-[11px] uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.2em]">
              {open ? t.close : t.connect}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
