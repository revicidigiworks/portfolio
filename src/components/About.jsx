
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Download,
  Monitor,
  Code2,
  Palette,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Server,
  Network,
  Settings,
  Languages,
  ChevronDown,
  X,
} from "lucide-react";

import { usePreferences } from "../context/PreferencesContext";

const content = {
  en: {
    section: "About Me",
    heading: "My Journey in",
    headingAccent: "IT & Digital Technology.",
    introduction: [
      "I am an IT and Digital Technology professional with experience across computer hardware, technical support, software development, and graphic design.",
      "My professional journey began in computer technical services, where I worked with hardware installation, Windows setup, computer maintenance, and hardware and software troubleshooting. This experience developed my understanding of technical support and everyday IT operations.",
      "I later expanded my work into frontend development and graphic design, building websites, developing digital solutions, and creating visual materials for different business needs.",
      "My current professional direction is focused on strengthening my capabilities in IT support, infrastructure, networking, and system administration, while continuing to develop my software skills.",
    ],
    expertiseTitle: "Areas of Expertise",
    expertise: [
      {
        title: "IT Support & Infrastructure",
        description:
          "Hardware and software troubleshooting, computer maintenance, Windows installation, and technical support.",
      },
      {
        title: "Software Development",
        description:
          "Frontend development, website implementation, and practical digital applications.",
      },
      {
        title: "Graphic Design",
        description:
          "Visual identity, branding, promotional materials, and digital content.",
      },
    ],
    profileTitle: "Professional Profile",
    professionalField: "Professional Field",
    careerFocus: "Career Focus",
    education: "Education",
    location: "Location",
    languages: "Languages",
    learningTitle: "Current Learning Focus",
    roadmap: "Professional Development Roadmap · 2027–2028",
    learning: [
      "IT Support Fundamentals",
      "System Administration",
      "Networking & Infrastructure",
      "Software Engineering",
    ],
    experienceButton: "My Experience",
    cvButton: "Download CV",
  },

  id: {
    section: "Tentang Saya",
    heading: "Perjalanan Saya di",
    headingAccent: "IT & Teknologi Digital.",
    introduction: [
      "Saya adalah profesional di bidang IT dan Teknologi Digital dengan pengalaman dalam perangkat keras komputer, dukungan teknis, pengembangan perangkat lunak, dan desain grafis.",
      "Perjalanan profesional saya dimulai dari layanan teknis komputer, dengan pekerjaan yang mencakup instalasi perangkat keras, pengaturan Windows, pemeliharaan komputer, serta penanganan masalah perangkat keras dan perangkat lunak. Pengalaman ini membangun pemahaman saya mengenai dukungan teknis dan operasional IT sehari-hari.",
      "Saya kemudian memperluas pengalaman ke bidang frontend development dan desain grafis, dengan mengembangkan website, membangun solusi digital, serta membuat materi visual untuk berbagai kebutuhan bisnis.",
      "Saat ini, arah pengembangan profesional saya berfokus pada peningkatan kemampuan di bidang IT support, infrastruktur, jaringan, dan administrasi sistem, sembari terus mengembangkan kemampuan software.",
    ],
    expertiseTitle: "Bidang Keahlian",
    expertise: [
      {
        title: "IT Support & Infrastruktur",
        description:
          "Troubleshooting perangkat keras dan perangkat lunak, pemeliharaan komputer, instalasi Windows, dan dukungan teknis.",
      },
      {
        title: "Pengembangan Perangkat Lunak",
        description:
          "Frontend development, implementasi website, dan pengembangan aplikasi digital praktis.",
      },
      {
        title: "Desain Grafis",
        description:
          "Identitas visual, branding, materi promosi, dan konten digital.",
      },
    ],
    profileTitle: "Profil Profesional",
    professionalField: "Bidang Profesional",
    careerFocus: "Fokus Karier",
    education: "Pendidikan",
    location: "Lokasi",
    languages: "Bahasa",
    learningTitle: "Fokus Pembelajaran Saat Ini",
    roadmap: "Peta Pengembangan Profesional · 2027–2028",
    learning: [
      "Dasar-Dasar IT Support",
      "Administrasi Sistem",
      "Jaringan & Infrastruktur",
      "Software Engineering",
    ],
    experienceButton: "Pengalaman Saya",
    cvButton: "Unduh CV",
  },
};

const expertiseIcons = [Server, Code2, Palette];

const expertiseColors = [
  {
    color: "text-cyan-400",
    background: "bg-cyan-400/10",
  },
  {
    color: "text-blue-400",
    background: "bg-blue-400/10",
  },
  {
    color: "text-indigo-400",
    background: "bg-indigo-400/10",
  },
];

const profileIcons = [
  BriefcaseBusiness,
  Server,
  GraduationCap,
  MapPin,
  Languages,
];

const learningIcons = [Monitor, Settings, Network, Code2];

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const { language, theme } = usePreferences();

  const isDark = theme === "dark";
  const t = content[language] || content.en;

  const [selectedCV, setSelectedCV] = useState(null);

  const profileInfo = [
    {
      icon: profileIcons[0],
      label: t.professionalField,
      value: "IT & Digital Technology",
    },
    {
      icon: profileIcons[1],
      label: t.careerFocus,
      value: "IT Support & Infrastructure",
    },
    {
      icon: profileIcons[2],
      label: t.education,
      value: "Computer & Network Engineering",
    },
    {
      icon: profileIcons[3],
      label: t.location,
      value: "Balikpapan, Indonesia",
    },
    {
      icon: profileIcons[4],
      label: t.languages,
      value: "Indonesian & English",
    },
  ];

  const reveal = {
    initial: prefersReducedMotion
      ? false
      : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6 },
  };

  const sectionBackground = isDark
    ? "bg-neutral-950 text-white"
    : "bg-neutral-50 text-neutral-950";

  const secondaryText = isDark
    ? "text-neutral-400"
    : "text-neutral-600";

  const mutedText = isDark
    ? "text-neutral-500"
    : "text-neutral-500";

  const cardBackground = isDark
    ? "border-white/[0.07] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]"
    : "border-neutral-200 bg-white hover:border-blue-200 hover:bg-white";

  const profileCardBackground = isDark
    ? "bg-[#090909]/95"
    : "bg-white/95";

  const profileBorder = isDark
    ? "border-white/10"
    : "border-neutral-200";

  const profileLabel = isDark
    ? "text-neutral-500"
    : "text-neutral-500";

  const profileValue = isDark
    ? "text-neutral-200"
    : "text-neutral-800";

  const learningCard = isDark
    ? "border-white/[0.06] bg-white/[0.025]"
    : "border-neutral-200 bg-neutral-50";

  return (
    <section
      id="about"
      className={`relative isolate overflow-hidden py-24 transition-colors duration-300 sm:py-28 lg:py-32 ${sectionBackground}`}
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className={`absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full blur-[140px] ${isDark ? "bg-blue-500/[0.07]" : "bg-blue-400/[0.10]"
            }`}
        />

        <div
          className={`absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full blur-[140px] ${isDark ? "bg-cyan-500/[0.07]" : "bg-cyan-400/[0.10]"
            }`}
        />

        <div
          className={`absolute inset-0 bg-[linear-gradient(rgba(128,128,128,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(128,128,128,0.6)_1px,transparent_1px)] bg-[size:55px_55px] ${isDark ? "opacity-[0.02]" : "opacity-[0.035]"
            }`}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

          {/* Main Content */}
          <motion.div {...reveal}>
            {/* Section Label */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-cyan-500" />

              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-500">
                {t.section}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {t.heading}

              <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                {t.headingAccent}
              </span>
            </h2>

            {/* Introduction */}
            <div
              className={`mt-7 max-w-xl space-y-5 text-sm leading-[1.9] sm:text-base ${secondaryText}`}
            >
              {t.introduction.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? isDark
                        ? "font-medium text-neutral-200"
                        : "font-medium text-neutral-800"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Areas of Expertise */}
            <div className="mt-9">
              <h3
                className={`mb-4 text-xs font-semibold uppercase tracking-[0.18em] ${mutedText}`}
              >
                {t.expertiseTitle}
              </h3>

              <div className="space-y-3">
                {t.expertise.map((item, index) => {
                  const Icon = expertiseIcons[index];
                  const colors = expertiseColors[index];

                  return (
                    <motion.div
                      key={item.title}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 12 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                      }}
                      className={`group flex items-start gap-4 rounded-2xl border p-4 transition-colors duration-300 sm:p-5 ${cardBackground}`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors.background} ${colors.color}`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <h4
                          className={`text-sm font-semibold ${isDark ? "text-white" : "text-neutral-900"
                            }`}
                        >
                          {item.title}
                        </h4>

                        <p
                          className={`mt-1 text-xs leading-relaxed sm:text-sm ${mutedText}`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Professional Profile */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative flex justify-center lg:sticky lg:top-28"
          >
            <div className="w-full max-w-md">

              {/* Profile Card */}
              <div className="relative rounded-[28px] bg-gradient-to-br from-cyan-500/40 via-blue-500/20 to-indigo-500/20 p-px">
                <div
                  className={`rounded-[27px] p-6 backdrop-blur-xl sm:p-8 ${profileCardBackground}`}
                >

                  {/* Card Header */}
                  <div className={`border-b pb-6 ${profileBorder}`}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-500 sm:text-xs">
                      {t.profileTitle}
                    </p>

                    <h3
                      className={`mt-3 text-xl font-bold sm:text-2xl ${isDark ? "text-white" : "text-neutral-900"
                        }`}
                    >
                      Muhammad Rafli Tawil
                    </h3>

                    <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                      IT & Digital Technology Professional
                    </p>
                  </div>

                  {/* Profile Information */}
                  <div
                    className={`divide-y ${isDark
                      ? "divide-white/[0.06]"
                      : "divide-neutral-100"
                      }`}
                  >
                    {profileInfo.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-4 py-4 first:pt-6 last:pb-6"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-cyan-500 ${isDark
                              ? "border-white/10 bg-white/[0.04]"
                              : "border-neutral-200 bg-neutral-50"
                              }`}
                          >
                            <Icon size={17} strokeWidth={1.8} />
                          </div>

                          <div className="min-w-0">
                            <p
                              className={`text-[10px] font-medium uppercase tracking-[0.16em] ${profileLabel}`}
                            >
                              {item.label}
                            </p>

                            <p
                              className={`mt-1 text-sm leading-relaxed ${profileValue}`}
                            >
                              {item.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Current Learning Focus */}
                  <div className={`border-t pt-6 ${profileBorder}`}>
                    <div className="mb-5">
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs ${isDark
                          ? "text-neutral-400"
                          : "text-neutral-600"
                          }`}
                      >
                        {t.learningTitle}
                      </p>

                      <p className={`mt-1.5 text-xs ${mutedText}`}>
                        {t.roadmap}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {t.learning.map((item, index) => {
                        const Icon = learningIcons[index];

                        return (
                          <div
                            key={item}
                            className={`flex items-center gap-2.5 rounded-xl border p-3 ${learningCard}`}
                          >
                            <Icon
                              size={16}
                              className="shrink-0 text-cyan-500"
                              strokeWidth={1.8}
                            />

                            <span
                              className={`text-[11px] font-medium leading-relaxed ${isDark
                                ? "text-neutral-300"
                                : "text-neutral-700"
                                }`}
                            >
                              {item}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

              {/* Actions */}
              <div className="relative mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href="#experience"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/10 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 sm:px-6"
                >
                  {t.experienceButton}
                  <ArrowRight size={17} />
                </a>
                <details className="group relative">
                  <summary
                    className={`inline-flex h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors duration-200 ${isDark
                      ? "border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.09]"
                      : "border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-100"
                      }`}
                  >
                    <Download size={17} />
                    {t.cvButton}
                    <ChevronDown
                      size={15}
                      className="transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>

                  <div
                    className={`absolute bottom-full right-0 z-50 mb-2 w-64 overflow-hidden rounded-xl border p-1.5 shadow-xl ${isDark
                      ? "border-white/10 bg-neutral-900"
                      : "border-neutral-200 bg-white"
                      }`}
                  >
                    {[
                      {
                        label: "IT Support",
                        file: "/cv/cv-it-support.png",
                      },
                      {
                        label: "Junior Frontend Developer",
                        file: "/cv/cv-frontend-developer.png",
                      },
                      {
                        label: "Graphic Designer",
                        file: "/cv/cv-graphic-designer.png",
                      },
                      {
                        label: "IT & Digital Technology Professional",
                        file: "/cv/cv-it-digital-technology.png",
                      },
                    ].map((cv) => (
                      <button
                        key={cv.file}
                        type="button"
                        onClick={() => setSelectedCV(cv)}
                        className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${isDark
                          ? "text-neutral-300 hover:bg-white/[0.07] hover:text-white"
                          : "text-neutral-700 hover:bg-neutral-100"
                          }`}
                      >
                        {cv.label}
                      </button>
                    ))}
                  </div>
                </details>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      {selectedCV && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCV(null)}
        >
          <div
            className={`relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border ${isDark
                ? "border-white/10 bg-neutral-950"
                : "border-neutral-200 bg-white"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-500/20 p-4">
              <h3 className="text-sm font-semibold">{selectedCV.label}</h3>

              <button
                type="button"
                onClick={() => setSelectedCV(null)}
                className="rounded-lg p-2 hover:bg-neutral-500/10"
                aria-label="Tutup preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="min-h-0 overflow-auto bg-neutral-500/5 p-3">
              <img
                src={selectedCV.file}
                alt={`CV ${selectedCV.label}`}
                className="mx-auto h-auto w-full max-w-2xl rounded-lg object-contain"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-neutral-500/20 p-4">
              <button
                type="button"
                onClick={() => setSelectedCV(null)}
                className="rounded-xl border border-neutral-500/20 px-4 py-2.5 text-sm"
              >
                Tutup
              </button>

              <a
                href={selectedCV.file}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Download size={16} />
                Unduh CV
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
