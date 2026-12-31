
import { motion, useReducedMotion } from "framer-motion";
import { usePreferences } from "../context/PreferencesContext";

const navigation = {
  en: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  id: [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang", href: "#about" },
    { label: "Pengalaman", href: "#experience" },
    { label: "Keahlian", href: "#skills" },
    { label: "Proyek", href: "#projects" },
    { label: "Kontak", href: "#contact" },
  ],
};

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/masrapdev",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-rafli-tawil-532288367/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rftawil/",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@rftawil",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6287873614988",
  },
];

const translations = {
  en: {
    next: "What's Next?",
    heading: "Have an idea?",
    highlight: "Let's make it happen.",
    description:
      "Whether it's an IT challenge, a digital project, or a professional opportunity, I'm open to meaningful conversations and collaborations.",
    cta: "Let's Connect",
    navigation: "Navigation",
    social: "Connect Beyond Work",
    role: "IT & Digital Technology Professional",
    bio:
      "Focused on IT support, infrastructure, and software development, with a background in graphic design. Building practical solutions through technology.",
    copyright: "All rights reserved.",
    backToTop: "Back to top",
  },
  id: {
    next: "Selanjutnya",
    heading: "Punya sebuah ide?",
    highlight: "Mari wujudkan bersama.",
    description:
      "Baik tantangan IT, proyek digital, maupun peluang profesional, saya terbuka untuk diskusi dan kolaborasi yang bermakna.",
    cta: "Mari Terhubung",
    navigation: "Navigasi",
    social: "Terhubung Lebih Lanjut",
    role: "Profesional IT & Teknologi Digital",
    bio:
      "Berfokus pada IT support, infrastruktur, dan pengembangan perangkat lunak, dengan latar belakang desain grafis. Membangun solusi praktis melalui teknologi.",
    copyright: "Hak cipta dilindungi.",
    backToTop: "Kembali ke atas",
  },
};

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const { language, theme } = usePreferences();

  const t = translations[language] || translations.en;
  const links = navigation[language] || navigation.en;
  const isDark = theme === "dark";

  const reveal = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.2,
    },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.5,
      ease: "easeOut",
    },
  };

  const footerTheme = isDark
    ? "bg-neutral-950 text-white"
    : "bg-neutral-50 text-neutral-950";

  const borderTheme = isDark
    ? "border-white/[0.08]"
    : "border-neutral-200";

  const mutedText = isDark
    ? "text-neutral-400"
    : "text-neutral-600";

  const headingText = isDark
    ? "text-neutral-500"
    : "text-neutral-500";

  const brandText = isDark
    ? "text-white hover:text-cyan-400"
    : "text-neutral-950 hover:text-cyan-600";

  const navText = isDark
    ? "text-neutral-400 hover:text-cyan-400"
    : "text-neutral-600 hover:text-cyan-600";

  const topButton = isDark
    ? "border-white/10 text-neutral-400 hover:border-cyan-400/30 hover:bg-cyan-400/[0.08] hover:text-cyan-400"
    : "border-neutral-300 text-neutral-500 hover:border-cyan-500/40 hover:bg-cyan-500/[0.08] hover:text-cyan-600";

  return (
    <footer
      className={`relative overflow-hidden px-4 pb-8 pt-20 sm:pt-24 ${footerTheme}`}
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-blue-500/[0.07] blur-[120px]" />
        <div className="absolute -bottom-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/[0.05] blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">

        {/* FINAL CTA */}

        <motion.div
          {...reveal}
          className="mb-20 text-center sm:mb-24"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-gradient-to-r from-transparent to-cyan-500" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-500">
              {t.next}
            </span>

            <span className="h-px w-9 bg-gradient-to-l from-transparent to-cyan-500" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {t.heading}

            <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {t.highlight}
            </span>
          </h2>

          <p className={`mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-base ${mutedText}`}>
            {t.description}
          </p>

          <motion.a
            href="#contact"
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-cyan-400"
          >
            {t.cta}

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </motion.a>
        </motion.div>

        {/* FOOTER CONTENT */}

        <div className={`grid grid-cols-1 gap-10 border-t pt-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 lg:pt-12 ${borderTheme}`}>

          {/* BRAND */}

          <motion.div {...reveal}>
            <a
              href="#hero"
              className={`inline-block text-lg font-bold tracking-wide transition-colors ${brandText}`}
            >
              MUHAMMAD RAFLI TAWIL
            </a>

            <p className="mt-2 text-xs font-medium tracking-wide text-cyan-500">
              {t.role}
            </p>

            <p className={`mt-5 max-w-sm text-sm leading-7 ${mutedText}`}>
              {t.bio}
            </p>
          </motion.div>

          {/* NAVIGATION */}

          <motion.div {...reveal}>
            <p className={`mb-5 text-[10px] font-bold uppercase tracking-[0.25em] ${headingText}`}>
              {t.navigation}
            </p>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-3"
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`w-fit text-sm transition-colors duration-200 ${navText}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* SOCIAL */}

          <motion.div {...reveal}>
            <p className={`mb-5 text-[10px] font-bold uppercase tracking-[0.25em] ${headingText}`}>
              {t.social}
            </p>

            <div className="flex flex-col gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex w-fit items-center gap-2 text-sm transition-colors duration-200 ${navText}`}
                >
                  <span>{social.label}</span>

                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

        </div>

        {/* BOTTOM BAR */}

        <div className={`mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:mt-14 sm:flex-row ${borderTheme}`}>

          <p className={`text-center text-xs sm:text-left ${headingText}`}>
            © {currentYear} Muhammad Rafli Tawil. {t.copyright}
          </p>

          <p className={`text-center text-[10px] font-medium tracking-[0.12em] ${isDark ? "text-neutral-600" : "text-neutral-500"}`}>
            BUILT WITH REACT · TAILWIND CSS · FRAMER MOTION
          </p>

          <a
            href="#hero"
            aria-label={t.backToTop}
            title={t.backToTop}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${topButton}`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </a>

        </div>
      </div>
    </footer>
  );
}
