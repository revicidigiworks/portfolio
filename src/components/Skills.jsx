
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Monitor,
  Code2,
  Palette,
  Wrench,
  BookOpen,
  CheckCircle2,
  Network,
  Server,
  Terminal,
  ChevronRight,
  Sparkles,
  Bot,
  Brain,
} from "lucide-react";

import { usePreferences } from "../context/PreferencesContext";

// SOFTWARE DEVELOPMENT
import reactIcon from "../assets/icons/react.svg";
import nextIcon from "../assets/icons/nextjs.svg";
import tailwindIcon from "../assets/icons/tailwind.svg";
import jsIcon from "../assets/icons/js.svg";
import htmlIcon from "../assets/icons/html.svg";
import cssIcon from "../assets/icons/css.svg";
import nodeIcon from "../assets/icons/nodejs.svg";
import expressIcon from "../assets/icons/express.svg";
import laravelIcon from "../assets/icons/laravel.svg";
import phpIcon from "../assets/icons/php.svg";
import mongoIcon from "../assets/icons/mongodb.svg";
import mysqlIcon from "../assets/icons/mysql.svg";

// GRAPHIC DESIGN
import figmaIcon from "../assets/icons/figma.svg";
import psIcon from "../assets/icons/photoshop.svg";
import aiIcon from "../assets/icons/illustrator.svg";
import canvaIcon from "../assets/icons/canva.svg";
import capcutIcon from "../assets/icons/capcut.svg";
import affinityIcon from "../assets/icons/affinity.svg";

// DEVELOPMENT TOOLS
import gitIcon from "../assets/icons/git.svg";
import githubIcon from "../assets/icons/github.svg";
import vscodeIcon from "../assets/icons/vscode.svg";
import vercelIcon from "../assets/icons/vercel.svg";
import postmanIcon from "../assets/icons/postman.svg";

const categories = [
  {
    id: "it",
    icon: Monitor,
    skills: [
      "Windows Installation",
      "Hardware Troubleshooting",
      "Software Troubleshooting",
      "Computer Maintenance",
      "Computer Assembly & Upgrade",
      "BIOS / UEFI Configuration",
      "Driver Installation",
      "Printer Installation",
      "Backup & Data Recovery",
      "Basic Networking",
    ],
  },
  {
    id: "software",
    icon: Code2,
    items: [
      { name: "HTML", icon: htmlIcon },
      { name: "CSS", icon: cssIcon },
      { name: "JavaScript", icon: jsIcon },
      { name: "React", icon: reactIcon },
      { name: "Next.js", icon: nextIcon },
      { name: "Tailwind CSS", icon: tailwindIcon },
      { name: "Node.js", icon: nodeIcon },
      { name: "Express", icon: expressIcon },
      { name: "Laravel", icon: laravelIcon },
      { name: "PHP", icon: phpIcon },
      { name: "MongoDB", icon: mongoIcon },
      { name: "MySQL", icon: mysqlIcon },
    ],
  },
  {
    id: "design",
    icon: Palette,
    items: [
      { name: "Photoshop", icon: psIcon },
      { name: "Illustrator", icon: aiIcon },
      { name: "Figma", icon: figmaIcon },
      { name: "Affinity", icon: affinityIcon },
      { name: "Canva", icon: canvaIcon },
      { name: "CapCut", icon: capcutIcon },
    ],
  },
  {
    id: "tools",
    icon: Wrench,
    items: [
      { name: "Git", icon: gitIcon },
      { name: "GitHub", icon: githubIcon },
      { name: "VS Code", icon: vscodeIcon },
      { name: "Vercel", icon: vercelIcon },
      { name: "Postman", icon: postmanIcon },
      {
        name: "Gemini AI",
        icon: null,
        lucideIcon: Sparkles,
      },
      {
        name: "ChatGPT",
        icon: null,
        lucideIcon: Bot,
      },
      {
        name: "Claude",
        icon: null,
        lucideIcon: Brain,
      },
    ],
  },
];

const learningFocus = [
  { name: "Networking", icon: Network },
  { name: "Linux", icon: Terminal },
  { name: "Windows Server", icon: Server },
  { name: "Virtualization", icon: Monitor },
  { name: "System Administration", icon: Wrench },
];

const translations = {
  en: {
    section: "Skills & Expertise",
    heading: "Technical Skills",
    headingAccent: "& Expertise.",
    description:
      "A combination of IT support experience, software development capabilities, and creative skills built through practical work and continuous learning.",

    categories: {
      it: {
        label: "IT Support & Infrastructure",
        shortLabel: "IT Support",
        description:
          "Technical support, hardware maintenance, and computer troubleshooting.",
        skills: {
          "Windows Installation": "Windows Installation",
          "Hardware Troubleshooting": "Hardware Troubleshooting",
          "Software Troubleshooting": "Software Troubleshooting",
          "Computer Maintenance": "Computer Maintenance",
          "Computer Assembly & Upgrade": "Computer Assembly & Upgrade",
          "BIOS / UEFI Configuration": "BIOS / UEFI Configuration",
          "Driver Installation": "Driver Installation",
          "Printer Installation": "Printer Installation",
          "Backup & Data Recovery": "Backup & Data Recovery",
          "Basic Networking": "Basic Networking",
        },
      },
      software: {
        label: "Software Development",
        shortLabel: "Software",
        description:
          "Web development technologies and practical application development.",
      },
      design: {
        label: "Graphic Design",
        shortLabel: "Design",
        description:
          "Visual communication, branding, and digital creative production.",
      },
      tools: {
        label: "Development Tools",
        shortLabel: "Tools",
        description:
          "Tools used for development, version control, and deployment workflows.",
      },
    },

    learningLabel: "Currently Learning",
    learningHeading: "Expanding Infrastructure Knowledge",
    learningDescription:
      "Developing deeper knowledge in networking, server administration, and infrastructure technologies as part of ongoing professional development.",
    learningNote: "Continuous learning & professional development",
    tabLabel: "Professional skill categories",
  },

  id: {
    section: "Keahlian & Kompetensi",
    heading: "Keahlian Teknis",
    headingAccent: "& Kompetensi.",
    description:
      "Kombinasi pengalaman IT support, kemampuan pengembangan perangkat lunak, dan keterampilan kreatif yang dibangun melalui pekerjaan praktis serta pembelajaran berkelanjutan.",

    categories: {
      it: {
        label: "IT Support & Infrastruktur",
        shortLabel: "IT Support",
        description:
          "Dukungan teknis, pemeliharaan perangkat keras, dan troubleshooting komputer.",
        skills: {
          "Windows Installation": "Instalasi Windows",
          "Hardware Troubleshooting": "Troubleshooting Hardware",
          "Software Troubleshooting": "Troubleshooting Software",
          "Computer Maintenance": "Pemeliharaan Komputer",
          "Computer Assembly & Upgrade": "Perakitan & Upgrade Komputer",
          "BIOS / UEFI Configuration": "Konfigurasi BIOS / UEFI",
          "Driver Installation": "Instalasi Driver",
          "Printer Installation": "Instalasi Printer",
          "Backup & Data Recovery": "Backup & Pemulihan Data",
          "Basic Networking": "Dasar Jaringan",
        },
      },
      software: {
        label: "Pengembangan Software",
        shortLabel: "Software",
        description:
          "Teknologi pengembangan web dan pembuatan aplikasi digital praktis.",
      },
      design: {
        label: "Desain Grafis",
        shortLabel: "Desain",
        description:
          "Komunikasi visual, branding, dan produksi konten kreatif digital.",
      },
      tools: {
        label: "Tools Pengembangan",
        shortLabel: "Tools",
        description:
          "Tools untuk pengembangan, version control, dan deployment.",
      },
    },

    learningLabel: "Sedang Dipelajari",
    learningHeading: "Memperluas Pengetahuan Infrastruktur",
    learningDescription:
      "Memperdalam pengetahuan tentang jaringan, administrasi server, dan teknologi infrastruktur sebagai bagian dari pengembangan profesional berkelanjutan.",
    learningNote: "Pembelajaran & pengembangan profesional berkelanjutan",
    tabLabel: "Kategori keahlian profesional",
  },
};

function SkillLogo({ item, isDark }) {
  const ItemIcon = item.lucideIcon;

  return (
    <div
      className={`group flex min-w-0 items-center gap-3 rounded-xl border p-3 transition-colors duration-200 sm:p-4 ${
        isDark
          ? "border-white/[0.07] bg-white/[0.025] hover:border-cyan-400/25 hover:bg-white/[0.055]"
          : "border-neutral-200 bg-white hover:border-blue-300 hover:bg-neutral-50"
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          isDark ? "bg-white/[0.05]" : "bg-neutral-100"
        }`}
      >
        {ItemIcon ? (
          <ItemIcon size={20} className="text-cyan-500" />
        ) : (
          <img
            src={item.icon}
            alt=""
            loading="lazy"
            className="h-5 w-5 object-contain transition-transform duration-200 group-hover:scale-110"
          />
        )}
      </div>

      <span
        className={`truncate text-xs transition-colors sm:text-sm ${
          isDark
            ? "text-gray-300 group-hover:text-white"
            : "text-neutral-700 group-hover:text-neutral-950"
        }`}
      >
        {item.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("it");

  const shouldReduceMotion = useReducedMotion();

  const { language, theme } = usePreferences();

  const isDark = theme === "dark";
  const t = translations[language] || translations.en;

  const activeCategory = categories.find(
    (category) => category.id === activeTab
  );

  const activeTranslation = t.categories[activeTab];
  const ActiveIcon = activeCategory.icon;

  const handleKeyDown = (event, index) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextCategory = categories[nextIndex];

    setActiveTab(nextCategory.id);

    document
      .getElementById(`skill-tab-${nextCategory.id}`)
      ?.focus();
  };

  const panelHeading = isDark
    ? "text-white"
    : "text-neutral-900";

  const secondaryText = isDark
    ? "text-gray-400"
    : "text-neutral-600";

  const mutedText = isDark
    ? "text-gray-500"
    : "text-neutral-500";

  const borderColor = isDark
    ? "border-white/[0.07]"
    : "border-neutral-200";

  const panelBackground = isDark
    ? "border-white/[0.07] bg-white/[0.025]"
    : "border-neutral-200 bg-white";

  return (
    <section
      id="skills"
      className={`relative overflow-hidden px-4 py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${
        isDark
          ? "bg-neutral-950 text-white"
          : "bg-neutral-50 text-neutral-950"
      }`}
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute -left-40 top-0 h-[400px] w-[400px] rounded-full blur-[120px] ${
            isDark
              ? "bg-cyan-500/[0.055]"
              : "bg-cyan-400/[0.09]"
          }`}
        />

        <div
          className={`absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full blur-[120px] ${
            isDark
              ? "bg-blue-500/[0.055]"
              : "bg-blue-400/[0.09]"
          }`}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        {/* SECTION HEADER */}
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-9 bg-cyan-500" />

          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-500">
            {t.section}
          </span>
        </div>

        <div className="mb-10 max-w-2xl sm:mb-12">
          <h2
            className={`text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${panelHeading}`}
          >
            {t.heading}

            <span className="mt-1 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {t.headingAccent}
            </span>
          </h2>

          <p
            className={`mt-4 text-sm leading-relaxed sm:text-base ${secondaryText}`}
          >
            {t.description}
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div
          className={`mb-7 grid grid-cols-2 gap-2 rounded-2xl border p-1.5 sm:grid-cols-4 ${panelBackground}`}
          role="tablist"
          aria-label={t.tabLabel}
        >
          {categories.map((category, index) => {
            const TabIcon = category.icon;
            const selected = activeTab === category.id;
            const translated = t.categories[category.id];

            return (
              <button
                key={category.id}
                id={`skill-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="skills-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(category.id)}
                onKeyDown={(event) =>
                  handleKeyDown(event, index)
                }
                className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-3 text-xs font-medium transition-all duration-200 sm:px-3 sm:text-sm ${
                  selected
                    ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/10"
                    : isDark
                      ? "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                      : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                <TabIcon size={16} className="shrink-0" />

                <span>{translated.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* SKILLS PANEL */}
        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeTab}`}
          className="min-h-[280px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: -6 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
              }}
            >
              {/* PANEL HEADER */}
              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "bg-cyan-500/10 text-cyan-600"
                  }`}
                >
                  <ActiveIcon size={20} />
                </div>

                <div className="min-w-0">
                  <h3
                    className={`text-base font-semibold sm:text-lg ${panelHeading}`}
                  >
                    {activeTranslation.label}
                  </h3>

                  <p className={`mt-1 text-xs leading-relaxed ${mutedText}`}>
                    {activeTranslation.description}
                  </p>
                </div>
              </div>

              {/* IT SUPPORT SKILLS */}
              {activeCategory.skills && (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCategory.skills.map((skill) => (
                    <div
                      key={skill}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 transition-colors duration-200 ${
                        isDark
                          ? "border-white/[0.07] bg-white/[0.025] hover:border-cyan-400/20"
                          : "border-neutral-200 bg-white hover:border-cyan-300"
                      }`}
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-cyan-500"
                      />

                      <span
                        className={`text-xs sm:text-sm ${
                          isDark
                            ? "text-gray-300"
                            : "text-neutral-700"
                        }`}
                      >
                        {activeTranslation.skills[skill]}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* TECHNOLOGY AND DESIGN TOOLS */}
              {activeCategory.items && (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {activeCategory.items.map((item) => (
                    <SkillLogo
                      key={item.name}
                      item={item}
                      isDark={isDark}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CURRENT LEARNING FOCUS */}
        <div
          className={`mt-10 border-t pt-7 sm:mt-12 sm:pt-8 ${borderColor}`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isDark
                  ? "bg-cyan-400/10 text-cyan-400"
                  : "bg-cyan-500/10 text-cyan-600"
              }`}
            >
              <BookOpen size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-500">
                {t.learningLabel}
              </p>

              <h3
                className={`mt-1 text-base font-semibold ${panelHeading}`}
              >
                {t.learningHeading}
              </h3>

              <p
                className={`mt-2 max-w-2xl text-xs leading-relaxed sm:text-sm ${secondaryText}`}
              >
                {t.learningDescription}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {learningFocus.map((item) => {
              const LearningIcon = item.icon;

              return (
                <div
                  key={item.name}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 ${
                    isDark
                      ? "border-white/[0.07] bg-white/[0.025]"
                      : "border-neutral-200 bg-white"
                  }`}
                >
                  <LearningIcon
                    size={14}
                    className="text-cyan-500"
                  />

                  <span
                    className={`text-xs ${
                      isDark
                        ? "text-gray-300"
                        : "text-neutral-700"
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            className={`mt-5 flex items-center gap-2 text-xs ${mutedText}`}
          >
            <ChevronRight
              size={14}
              className="text-cyan-500"
            />

            <span>{t.learningNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
