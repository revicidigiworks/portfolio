
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  BriefcaseBusiness,
  ChevronDown,
  CalendarDays,
  Code2,
  Wrench,
  Palette,
  GraduationCap,
  History,
  Layers3,
} from "lucide-react";

import { usePreferences } from "../context/PreferencesContext";

const experiences = [
  {
    id: 1,
    title: "Freelance IT Support & Technical Services",
    company: "Independent",
    period: "2024 – Present",
    category: "IT Support",
    group: "recent",
    description: [
      "Handled laptop, desktop computer, mobile phone, and printer servicing.",
      "Installed and reinstalled Windows, drivers, and application software.",
      "Performed hardware and software troubleshooting.",
      "Handled computer upgrades, including SSD, HDD, and RAM.",
      "Provided PC setup, maintenance, and technical assistance.",
    ],
  },
  {
    id: 2,
    title: "IT Team / Web Developer",
    company: "PT Sebelas Bintang Jaya",
    period: "2025 – 2026",
    category: "Software Development",
    group: "recent",
    description: [
      "Developed the Pickleball House Balikpapan website using React, Vite, Tailwind CSS, Node.js, and Express.",
      "Built the Coda website using Laravel.",
      "Developed the Borneo Anfield Stadium website using Next.js and Tailwind CSS.",
      "Worked on internal and public-facing web systems.",
    ],
  },
  {
    id: 3,
    title: "Graphic Designer",
    company: "PT Sebelas Bintang Jaya",
    period: "2025",
    category: "Graphic Design",
    group: "recent",
    description: [
      "Handled visual design needs for a Muslimah salon.",
      "Worked on branding for PT Cahaya Indonesia Wisata (Umrah Travel).",
      "Created promotional materials, posters, banners, and digital campaigns.",
    ],
  },
  {
    id: 4,
    title: "Company Profile Design Projects",
    company: "Multiple Corporate Clients",
    period: "2025 – 2026",
    category: "Graphic Design",
    group: "recent",
    description: [
      "Designed company profiles for PT Anugerah Jaya Mulia Utama.",
      "Designed company profiles for PT Anugerah Jaya Beton.",
      "Developed layouts and visual materials aligned with corporate branding.",
    ],
  },
  {
    id: 5,
    title: "Website Revamp",
    company: "Berkah Muara Farm – Sleman, Yogyakarta",
    period: "2026",
    category: "Software Development",
    group: "recent",
    description: [
      "Redesigned the website's visual appearance and layout.",
      "Improved page structure and responsive user experience.",
      "Worked with WordPress and Elementor.",
    ],
  },
  {
    id: 6,
    title: "Freelance Design Projects",
    company: "Multiple Clients",
    period: "2024 – 2026",
    category: "Graphic Design",
    group: "recent",
    description: [
      "Created banners for Kedai Nisa, An Nasr Cell, Pandawa Mobil, and Kuliner Ayu Nabila.",
      "Designed social media content, price lists, and promotional materials.",
      "Created T-shirt, sticker, and UMKM branding designs.",
    ],
  },
  {
    id: 7,
    title: "Personal Portfolio Website",
    company: "Personal Project",
    period: "2026",
    category: "Software Development",
    group: "recent",
    description: [
      "Developed a personal portfolio using React, Vite, and Tailwind CSS.",
      "Built reusable and responsive interface components.",
      "Presented professional experience and selected projects.",
    ],
  },
  {
    id: 8,
    title: "Graphic Designer & IT Support",
    company: "Yayasan Masjid Berkah Box Indonesia",
    period: "2022 – 2024",
    category: "IT Support",
    group: "earlier",
    description: [
      "Created posters, social media content, and visual materials.",
      "Handled computer maintenance and software installation.",
      "Provided technical support for devices and digital operations.",
    ],
  },
  {
    id: 9,
    title: "Programming Tutor",
    company: "SMAT Bimbel Balikpapan",
    period: "2022",
    category: "Other",
    group: "earlier",
    description: [
      "Taught programming fundamentals to students.",
      "Introduced HTML, CSS, JavaScript, and programming logic.",
      "Guided students through practical coding exercises.",
    ],
  },
  {
    id: 10,
    title: "Frontend Developer",
    company: "Kedai Computerworks",
    period: "2021",
    category: "Software Development",
    group: "earlier",
    description: [
      "Developed a Pet Shop web application using SvelteKit.",
      "Implemented CRUD features and frontend interfaces.",
      "Collaborated with the programming division during development.",
    ],
  },
  {
    id: 11,
    title: "IT Hardware Technician Intern",
    company: "Flashnet Computer Makassar",
    period: "2021",
    category: "IT Support",
    group: "earlier",
    description: [
      "Installed Windows operating systems and configured computer systems.",
      "Performed basic hardware diagnostics and troubleshooting.",
      "Assisted with computer maintenance and customer technical support.",
    ],
  },
];

const filters = [
  "All",
  "IT Support",
  "Software Development",
  "Graphic Design",
  "Other",
];

const translations = {
  en: {
    section: "PROFESSIONAL EXPERIENCE",
    heading: "Experience",
    description:
      "Professional experience across IT support, software development, and digital design through employment and independent work.",
    experiences: "Experiences",
    fields: "Core fields",
    since: "Since",
    filter: "Filter by expertise",
    results: "results",
    recent: "Recent Experience",
    earlier: "Earlier Experience",
    earlierDescription:
      "Previous roles and early career background · 2021–2024",
    entries: "entries",
    empty: "No experience found in this category.",
    footer:
      "Professional roles, freelance engagements, and selected projects.",
    categories: {
      All: "All",
      "IT Support": "IT Support",
      "Software Development": "Software Development",
      "Graphic Design": "Graphic Design",
      Other: "Other",
    },
    show: "Show",
    hide: "Hide",
  },
  id: {
    section: "PENGALAMAN PROFESIONAL",
    heading: "Pengalaman",
    description:
      "Pengalaman profesional di bidang IT support, pengembangan perangkat lunak, dan desain digital melalui pekerjaan serta proyek independen.",
    experiences: "Pengalaman",
    fields: "Bidang utama",
    since: "Sejak",
    filter: "Filter berdasarkan keahlian",
    results: "hasil",
    recent: "Pengalaman Terbaru",
    earlier: "Pengalaman Sebelumnya",
    earlierDescription:
      "Riwayat pekerjaan dan awal perjalanan karier · 2021–2024",
    entries: "pengalaman",
    empty: "Tidak ada pengalaman pada kategori ini.",
    footer:
      "Pengalaman profesional, pekerjaan freelance, dan proyek pilihan.",
    categories: {
      All: "Semua",
      "IT Support": "IT Support",
      "Software Development": "Pengembangan Software",
      "Graphic Design": "Desain Grafis",
      Other: "Lainnya",
    },
    show: "Tampilkan",
    hide: "Sembunyikan",
  },
};

const categoryStyles = {
  "IT Support": {
    text: "text-cyan-500",
    icon: Wrench,
  },
  "Software Development": {
    text: "text-blue-500",
    icon: Code2,
  },
  "Graphic Design": {
    text: "text-indigo-500",
    icon: Palette,
  },
  Other: {
    text: "text-neutral-500",
    icon: GraduationCap,
  },
};

function ExperienceRow({
  item,
  expanded,
  onToggle,
  reduceMotion,
  isDark,
  language,
}) {
  const style =
    categoryStyles[item.category] || categoryStyles.Other;

  const t = translations[language] || translations.en;

  const textPrimary = isDark
    ? "text-white"
    : "text-neutral-900";

  const textSecondary = isDark
    ? "text-white/40"
    : "text-neutral-500";

  const borderColor = isDark
    ? "border-white/[0.07]"
    : "border-neutral-200";

  return (
    <div className={`border-b last:border-b-0 ${borderColor}`}>
      <div className="flex items-center gap-3 py-3 sm:gap-5 sm:py-3.5">
        <div className="hidden w-28 shrink-0 sm:block">
          <span
            className={`text-xs tabular-nums ${textSecondary}`}
          >
            {item.period}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              className={`text-[9px] font-semibold uppercase tracking-[0.13em] ${style.text}`}
            >
              {t.categories[item.category]}
            </span>

            <span
              className={`text-[10px] sm:hidden ${textSecondary}`}
            >
              {item.period}
            </span>
          </div>

          <h3
            className={`text-sm font-semibold leading-snug sm:text-[15px] ${textPrimary}`}
          >
            {item.title}
          </h3>

          <p
            className={`mt-1 truncate text-xs ${textSecondary}`}
          >
            {item.company}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-label={`${expanded ? t.hide : t.show} ${item.title}`}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
            expanded
              ? "bg-cyan-500/10 text-cyan-500"
              : isDark
                ? "text-white/35 hover:bg-white/[0.06] hover:text-white"
                : "text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"
          }`}
        >
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={
              reduceMotion
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              reduceMotion
                ? undefined
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-0 sm:pl-28">
              <ul
                className={`space-y-2 border-l pl-4 ${
                  isDark
                    ? "border-cyan-400/20"
                    : "border-cyan-500/30"
                }`}
              >
                {item.description.map((detail, index) => (
                  <li
                    key={index}
                    className={`relative text-xs leading-5 sm:text-[13px] ${
                      isDark
                        ? "text-white/55"
                        : "text-neutral-600"
                    }`}
                  >
                    <span className="absolute -left-[17px] top-[7px] h-1.5 w-1.5 rounded-full bg-cyan-500/70" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [showEarlier, setShowEarlier] = useState(false);

  const reduceMotion = useReducedMotion();

  const { language, theme } = usePreferences();

  const isDark = theme === "dark";
  const t = translations[language] || translations.en;

  const filtered =
    filter === "All"
      ? experiences
      : experiences.filter(
          (item) => item.category === filter
        );

  const recentItems = filtered.filter(
    (item) => item.group === "recent"
  );

  const earlierItems = filtered.filter(
    (item) => item.group === "earlier"
  );

  const countFor = (category) =>
    category === "All"
      ? experiences.length
      : experiences.filter(
          (item) => item.category === category
        ).length;

  const toggleFilter = (category) => {
    setFilter(category);
    setExpandedId(null);
    setShowEarlier(category !== "All");
  };

  const headingColor = isDark
    ? "text-white"
    : "text-neutral-950";

  const secondaryText = isDark
    ? "text-white/50"
    : "text-neutral-600";

  const mutedText = isDark
    ? "text-white/40"
    : "text-neutral-500";

  const dividerColor = isDark
    ? "border-white/10"
    : "border-neutral-200";

  const inactiveFilter = isDark
    ? "border-white/10 text-white/45 hover:border-white/20 hover:text-white/80"
    : "border-neutral-200 text-neutral-500 hover:border-blue-300 hover:text-neutral-900";

  const activeFilter = isDark
    ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-200"
    : "border-blue-400/40 bg-blue-50 text-blue-700";

  return (
    <section
      id="experience"
      className={`relative overflow-hidden px-4 py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${
        isDark
          ? "bg-black text-white"
          : "bg-neutral-50 text-neutral-950"
      }`}
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute left-1/2 top-0 h-[350px] w-[700px] max-w-full -translate-x-1/2 rounded-full blur-[120px] ${
            isDark
              ? "bg-blue-500/[0.07]"
              : "bg-blue-400/[0.10]"
          }`}
        />

        <div
          className={`absolute bottom-0 right-0 h-[280px] w-[400px] rounded-full blur-[120px] ${
            isDark
              ? "bg-cyan-500/[0.035]"
              : "bg-cyan-400/[0.08]"
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <div className="mb-4 flex items-center gap-2">
            <BriefcaseBusiness
              size={15}
              className="text-cyan-500"
            />

            <span
              className={`text-xs font-medium tracking-[0.2em] ${
                isDark ? "text-white/45" : "text-neutral-500"
              }`}
            >
              {t.section}
            </span>
          </div>

          <h2
            className={`text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl ${headingColor}`}
          >
            {t.heading}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              .
            </span>
          </h2>

          <p
            className={`mt-4 max-w-xl text-sm leading-7 sm:text-base ${secondaryText}`}
          >
            {t.description}
          </p>
        </motion.div>

        {/* Compact overview */}
        <div
          className={`mb-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-y py-4 ${dividerColor}`}
        >
          <div className="flex items-baseline gap-2">
            <span
              className={`text-xl font-semibold tabular-nums ${headingColor}`}
            >
              11
            </span>
            <span className={`text-[11px] ${mutedText}`}>
              {t.experiences}
            </span>
          </div>

          <span
            className={`h-4 w-px ${
              isDark ? "bg-white/10" : "bg-neutral-200"
            }`}
          />

          <div className="flex items-baseline gap-2">
            <span
              className={`text-xl font-semibold tabular-nums ${headingColor}`}
            >
              03
            </span>
            <span className={`text-[11px] ${mutedText}`}>
              {t.fields}
            </span>
          </div>

          <span
            className={`h-4 w-px ${
              isDark ? "bg-white/10" : "bg-neutral-200"
            }`}
          />

          <div className="flex items-baseline gap-2">
            <span
              className={`text-xl font-semibold tabular-nums ${headingColor}`}
            >
              2021
            </span>
            <span className={`text-[11px] ${mutedText}`}>
              {t.since}
            </span>
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-7">
          <div className="mb-3 flex items-center justify-between">
            <span
              className={`text-xs font-medium ${secondaryText}`}
            >
              {t.filter}
            </span>

            <span
              className={`text-[10px] tabular-nums ${mutedText}`}
            >
              {filtered.length} {t.results}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((category) => {
              const active = filter === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleFilter(category)}
                  aria-pressed={active}
                  className={`flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    active ? activeFilter : inactiveFilter
                  }`}
                >
                  {t.categories[category]}

                  <span className="text-[9px] tabular-nums opacity-60">
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent experience */}
        <div>
          <div
            className={`mb-1 flex items-center justify-between ${
              isDark ? "text-white" : "text-neutral-900"
            }`}
          >
            <h3
              className={`text-xs font-semibold uppercase tracking-[0.15em] ${
                isDark ? "text-white/65" : "text-neutral-700"
              }`}
            >
              {t.recent}
            </h3>

            <span className={`text-[10px] ${mutedText}`}>
              2024 – Present
            </span>
          </div>

          <div>
            {recentItems.map((item) => (
              <ExperienceRow
                key={item.id}
                item={item}
                expanded={expandedId === item.id}
                onToggle={() =>
                  setExpandedId(
                    expandedId === item.id ? null : item.id
                  )
                }
                reduceMotion={reduceMotion}
                isDark={isDark}
                language={language}
              />
            ))}
          </div>
        </div>

        {/* Earlier experience */}
        {earlierItems.length > 0 && (
          <div
            className={`mt-5 border-t pt-4 ${dividerColor}`}
          >
            <button
              type="button"
              onClick={() => {
                setShowEarlier(!showEarlier);
                setExpandedId(null);
              }}
              aria-expanded={showEarlier}
              className="flex min-h-10 w-full items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <span className="flex items-center gap-2.5">
                <History
                  size={15}
                  className={mutedText}
                />

                <span>
                  <span
                    className={`block text-xs font-semibold ${
                      isDark
                        ? "text-white/75"
                        : "text-neutral-800"
                    }`}
                  >
                    {t.earlier}
                  </span>

                  <span
                    className={`mt-1 block text-[10px] ${mutedText}`}
                  >
                    {t.earlierDescription}
                  </span>
                </span>
              </span>

              <span
                className={`flex shrink-0 items-center gap-2 text-[10px] ${mutedText}`}
              >
                {earlierItems.length} {t.entries}

                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    showEarlier ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showEarlier && (
                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { height: 0, opacity: 0 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                  }}
                  className="overflow-hidden"
                >
                  <div
                    className={`mt-2 border-t ${
                      isDark
                        ? "border-white/[0.07]"
                        : "border-neutral-200"
                    }`}
                  >
                    {earlierItems.map((item) => (
                      <ExperienceRow
                        key={item.id}
                        item={item}
                        expanded={expandedId === item.id}
                        onToggle={() =>
                          setExpandedId(
                            expandedId === item.id
                              ? null
                              : item.id
                          )
                        }
                        reduceMotion={reduceMotion}
                        isDark={isDark}
                        language={language}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-10 text-center">
            <Layers3
              size={22}
              className={`mx-auto mb-3 ${mutedText}`}
            />

            <p className={`text-sm ${secondaryText}`}>
              {t.empty}
            </p>
          </div>
        )}

        {/* Footer note */}
        <div
          className={`mt-9 flex items-center gap-3 text-[10px] leading-relaxed ${mutedText}`}
        >
          <span className="h-px w-7 shrink-0 bg-cyan-500/50" />
          {t.footer}
        </div>
      </div>
    </section>
  );
}
