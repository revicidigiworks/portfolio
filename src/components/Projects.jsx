
import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Monitor,
  Utensils,
  Smartphone,
  Layers3,
  Palette,
  Wrench,
  BrainCircuit,
  ClipboardList,
  ReceiptText,
  Eye,
  X,

  QrCode,


} from "lucide-react";

import { usePreferences } from "../context/PreferencesContext";

import borneo from "../assets/images/borneo.png";
import pickleball from "../assets/images/pickleball.png";
import berkah from "../assets/images/berkahmuarafarm.png";
import complainMonitor from "../assets/images/complain-monitor.png";
import fliv from "../assets/images/fliv.png";
import tnxafour from "../assets/images/tnxafour.png";
import flivSense from "../assets/images/flivSense.png";
import flivTracking from "../assets/images/flivTracking.png";
import pricelist from "../assets/images/pricelist.png";
import itSupport from "../assets/images/it-support.png";
import qrap from "../assets/images/qrap.png";

// GRAPHIC DESIGN PREVIEW
// Simpan gambar di public/projects/print-design/
const printDesigns = [
  {
    id: "poster",
    title: "Poster Design",
    subtitle: "Promotional & Event Posters",
    description:
      "A selection of poster designs created for promotional, informational, and event communication purposes.",
    image: "/projects/print-design/poster.webp",
    designType: "Poster",
    tech: ["Poster", "Print Design", "Visual Communication"],
  },
  {
    id: "banner",
    title: "Banner Design",
    subtitle: "Large Format Visual Design",
    description:
      "A collection of banner designs developed for business promotions, events, and public-facing visual displays.",
    image: "/projects/print-design/banner.webp",
    designType: "Banner",
    tech: ["Banner", "Large Format", "Print Design"],
  },
  {
    id: "flyer-brochure",
    title: "Flyer & Brochure Design",
    subtitle: "Marketing & Informational Materials",
    description:
      "Printed communication materials designed to present information, services, and promotional messages clearly.",
    image: "/projects/print-design/flyer.webp",
    designType: "Flyer & Brochure",
    tech: ["Flyer", "Brochure", "Layout Design"],
  },
  {
    id: "other-print",
    title: "Other Print Design",
    subtitle: "Various Print Materials",
    description:
      "Selected print design work covering supporting promotional and business communication materials.",
    image: "/projects/print-design/other.webp",
    designType: "Other Print",
    tech: ["Sticker", "Packaging", "Print Design"],
  },
];

const projects = [
  {
    id: 1,
    title: "Borneo Anfield Stadium",
    subtitle: "Company Profile Website",
    category: "Web App",
    description:
      "A company profile website presenting a sports facility business, its services, and key information through a responsive web experience.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    image: borneo,
    icon: Globe,
    live: "https://revicidigiworks.github.io/borneoanfieldstadium",
  },
  {
    id: 2,
    title: "Pickleball House",
    subtitle: "Booking System",
    category: "Web App",
    description:
      "A web-based booking platform for a sports facility, featuring schedule availability and reservation management through API integration.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
    image: pickleball,
    icon: Code2,
    live: "https://www.pickleballhouse.id/jadwal",
  },
  {
    id: 3,
    title: "FLIV Service Center",
    subtitle: "Digital Service Website",
    category: "Web App",
    description:
      "A website developed to present the FLIV Service Center digital service identity and its offerings.",
    tech: [],
    image: fliv,
    icon: Monitor,
    live: "https://flivdigitalservices.vercel.app/",
  },
  {
    id: 15,
    title: "QRAP – Free QR Code Generator",
    subtitle: "Free QR Code Generator",
    category: "Web App",
    description:
      "A free QR code generator web application that lets users create and download QR codes through a clean and straightforward interface.",
    tech: ["React", "Vite", "Tailwind CSS"],
    image: qrap,
    icon: QrCode,
    live: "https://myqrap.vercel.app/",
  },
  {
    id: 8,
    title: "FLIV Sense AI",
    subtitle: "Intelligent Device Diagnostics",
    category: "Web App",
    description:
      "An AI-assisted device diagnostics tool that helps analyze hardware issues and organize step-by-step inspection procedures.",
    tech: ["AI-Assisted Diagnostics", "Device Troubleshooting"],
    image: flivSense,
    icon: BrainCircuit,
    live: "https://flivdigitalservices.vercel.app/flivsense",
  },
  {
    id: 9,
    title: "FLIV Service Tracking",
    subtitle: "Device Service Tracking System",
    category: "Web App",
    description:
      "A service tracking platform that lets customers check device repair progress and current service status.",
    tech: ["Service Tracking", "Customer Portal"],
    image: flivTracking,
    icon: ClipboardList,
    live: "https://flivdigitalservices.vercel.app/track/SR-2026-00004",
  },
  {
    id: 4,
    title: "Complain Monitor",
    subtitle: "Kitchen Communication System",
    category: "Web App",
    description:
      "A kitchen communication system that connects front-of-house staff with the kitchen team through a centralized complaint monitoring interface.",
    tech: ["React", "Vite", "Tailwind CSS", "Google Apps Script"],
    image: complainMonitor,
    icon: Utensils,
    live: "https://complain-monitor-sigma.vercel.app/",
  },
  {
    id: 5,
    title: "TN X A4 Kitchen",
    subtitle: "LinkHub & Feedback Form",
    category: "Web App",
    description:
      "A branded LinkHub website that brings important links and a customer feedback form into one accessible destination.",
    tech: [],
    image: tnxafour,
    icon: Smartphone,
    live: "https://tnxafour.com/",
  },
  {
    id: 10,
    title: "Price List Salon Audry Muslimah & SPA",
    subtitle: "Digital Price List",
    category: "Web App",
    description:
      "A digital price list website presenting salon and spa services in an accessible online format.",
    tech: ["Digital Catalog", "Responsive Website"],
    image: pricelist,
    icon: ReceiptText,
    live: "https://www.salonaudrymuslimahandspa.store/",
  },
  {
    id: 6,
    title: "Berkah Muara Farm",
    subtitle: "E-Commerce Website",
    category: "Web App",
    description:
      "An e-commerce website customized with WordPress and WooCommerce, focusing on product organization and the customer purchasing experience.",
    tech: ["WordPress", "WooCommerce", "Elementor"],
    image: berkah,
    icon: Layers3,
    live: null,
  },
  {
    id: 7,
    title: "IT Support & Technical Services",
    subtitle: "Freelance Technical Support",
    category: "IT Support",
    description:
      "Technical services covering computer and laptop troubleshooting, Windows installation, software configuration, hardware upgrades, printer setup, and device maintenance.",
    tech: [
      "Windows",
      "Hardware",
      "Troubleshooting",
      "PC Maintenance",
    ],
    image: itSupport,
    icon: Wrench,
    live: null,
  },
  ...printDesigns.map((design, index) => ({
    ...design,
    id: index + 11,
    category: "Graphic Design",
    icon: Palette,
    live: null,
  })),
];

const categories = [
  { value: "All", en: "All Projects", id: "Semua Proyek" },
  { value: "IT Support", en: "IT Support", id: "IT Support" },
  { value: "Web App", en: "Web App", id: "Aplikasi Web" },
  {
    value: "Graphic Design",
    en: "Graphic Design",
    id: "Desain Grafis",
  },
];

const translations = {
  en: {
    section: "Portfolio",
    heading: "Selected",
    headingAccent: "Projects & Works.",
    description:
      "A collection of technical services, web applications, and creative works developed through practical experience.",
    showing: "Showing",
    projects: "projects",
    selectedWork: "Selected Work",
    selectedProject: "Selected Project",
    preview: "Open Preview",
    viewProject: "View Project",
    technicalServices: "TECHNICAL SERVICES",
    projectPreview: "PROJECT PREVIEW",
    swipe: "Swipe to explore",
    modalLabel: "Graphic Design Preview",
    close: "Close preview",
    previous: "Previous project",
    next: "Next project",
    goTo: "Go to project",
    noProjects: "No projects found in this category.",
  },
  id: {
    section: "Portofolio",
    heading: "Pilihan",
    headingAccent: "Proyek & Karya.",
    description:
      "Kumpulan layanan teknis, aplikasi web, dan karya kreatif yang dikembangkan melalui pengalaman praktis.",
    showing: "Menampilkan",
    projects: "proyek",
    selectedWork: "Karya Pilihan",
    selectedProject: "Proyek Pilihan",
    preview: "Lihat Desain",
    viewProject: "Lihat Proyek",
    technicalServices: "LAYANAN TEKNIS",
    projectPreview: "PRATINJAU PROYEK",
    swipe: "Geser untuk melihat",
    modalLabel: "Pratinjau Desain Grafis",
    close: "Tutup pratinjau",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    goTo: "Lihat proyek",
    noProjects: "Tidak ada proyek dalam kategori ini.",
  },
};

const projectTranslations = {
  en: {},
  id: {
    "Complain Monitor": {
      subtitle: "Sistem Komunikasi Kitchen",
      description:
        "Sistem komunikasi kitchen yang menghubungkan staf front-of-house dengan tim dapur melalui antarmuka pemantauan keluhan terpusat.",
    },
    "Pickleball House": {
      subtitle: "Sistem Booking",
      description:
        "Platform booking fasilitas olahraga berbasis web dengan fitur ketersediaan jadwal dan pengelolaan reservasi melalui integrasi API.",
    },
    "Borneo Anfield Stadium": {
      subtitle: "Website Profil Perusahaan",
      description:
        "Website profil perusahaan yang menampilkan bisnis fasilitas olahraga, layanan, dan informasi utama melalui pengalaman web responsif.",
    },
    "FLIV Service Center": {
      subtitle: "Website Layanan Digital",
      description:
        "Website yang dikembangkan untuk memperkenalkan identitas layanan digital dan penawaran FLIV Service Center.",
    },
    "FLIV Sense AI": {
      subtitle: "Diagnostik Perangkat Cerdas",
      description:
        "Alat diagnostik perangkat berbantuan AI untuk menganalisis masalah hardware dan menyusun langkah pemeriksaan secara bertahap.",
    },
    "FLIV Service Tracking": {
      subtitle: "Sistem Pelacakan Servis Perangkat",
      description:
        "Platform pelacakan servis yang memungkinkan pelanggan memeriksa progres perbaikan perangkat dan status servis terkini.",
    },
    "Price List Salon Audry Muslimah & SPA": {
      subtitle: "Daftar Harga Digital",
      description:
        "Website daftar harga digital yang menampilkan layanan salon dan spa dalam format online yang mudah diakses.",
    },
    "TN X A4 Kitchen": {
      subtitle: "LinkHub & Formulir Feedback",
      description:
        "Website LinkHub yang menggabungkan tautan penting dan formulir feedback pelanggan dalam satu tujuan yang mudah diakses.",
    },
    "Berkah Muara Farm": {
      subtitle: "Website E-Commerce",
      description:
        "Website e-commerce yang dikustomisasi menggunakan WordPress dan WooCommerce dengan fokus pada pengelolaan produk dan pengalaman pembelian pelanggan.",
    },
    "IT Support & Technical Services": {
      subtitle: "Layanan Dukungan Teknis Freelance",
      description:
        "Layanan teknis meliputi troubleshooting komputer dan laptop, instalasi Windows, konfigurasi software, upgrade hardware, instalasi printer, dan pemeliharaan perangkat.",
    },
    "Poster Design": {
      subtitle: "Poster Promosi & Acara",
      description:
        "Pilihan desain poster untuk kebutuhan promosi, informasi, dan komunikasi acara.",
    },
    "Banner Design": {
      subtitle: "Desain Visual Format Besar",
      description:
        "Kumpulan desain banner untuk promosi bisnis, acara, dan kebutuhan tampilan visual publik.",
    },
    "Flyer & Brochure Design": {
      subtitle: "Materi Promosi & Informasi",
      description:
        "Materi komunikasi cetak untuk menyampaikan informasi, layanan, dan pesan promosi secara jelas.",
    },
    "Other Print Design": {
      subtitle: "Berbagai Materi Cetak",
      description:
        "Pilihan karya desain cetak untuk mendukung kebutuhan promosi dan komunikasi bisnis.",
    },
    "QRAP – Free QR Code Generator": {
      subtitle: "Generator QR Code Gratis",
      description:
        "Aplikasi web gratis untuk membuat dan mengunduh QR Code melalui antarmuka yang bersih dan mudah digunakan.",
    },
  },
};

function ProjectCard({
  project,
  index,
  onPreview,
  reduceMotion,
  isDark,
  language,
}) {
  const Icon = project.icon;
  const isGraphicDesign = project.category === "Graphic Design";

  const t = translations[language] || translations.en;

  const localized =
    projectTranslations[language]?.[project.title] || {};

  const subtitle = localized.subtitle || project.subtitle;
  const description =
    localized.description || project.description;

  const cardTheme = isDark
    ? "border-white/[0.07] bg-white/[0.025] hover:border-cyan-400/30 hover:bg-white/[0.04]"
    : "border-neutral-200 bg-white hover:border-blue-300 hover:bg-white";

  const titleColor = isDark
    ? "text-white"
    : "text-neutral-900";

  const secondaryText = isDark
    ? "text-white/45"
    : "text-neutral-600";

  const mutedText = isDark
    ? "text-white/30"
    : "text-neutral-400";

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
        delay: reduceMotion ? 0 : index * 0.04,
      }}
      className={`group flex h-[440px] w-[82vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-colors duration-300 sm:h-[450px] sm:w-[320px] ${cardTheme}`}
    >
      {/* PROJECT IMAGE */}
      <div
        className={`relative flex h-[180px] shrink-0 items-center justify-center overflow-hidden sm:h-[190px] ${isDark ? "bg-neutral-900" : "bg-neutral-100"
          }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${isGraphicDesign
              ? "object-cover"
              : "object-cover"
              }`}
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/[0.10] via-blue-500/[0.06] to-indigo-500/[0.10]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(128,128,128,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(128,128,128,0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="relative flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-500">
                <Icon size={26} strokeWidth={1.5} />
              </div>

              <span
                className={`text-[9px] font-medium tracking-[0.2em] ${isDark ? "text-white/30" : "text-neutral-500"
                  }`}
              >
                {project.category === "IT Support"
                  ? t.technicalServices
                  : t.projectPreview}
              </span>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        <span className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-[10px] text-white/90 backdrop-blur">
          {project.category === "IT Support"
            ? "IT Support"
            : project.category === "Web App"
              ? "Web App"
              : language === "id"
                ? "Desain Grafis"
                : "Graphic Design"}
        </span>
      </div>

      {/* PROJECT INFORMATION */}
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <p className="truncate text-[10px] font-medium uppercase tracking-wider text-cyan-500">
          {subtitle}
        </p>

        <h3
          className={`mt-2 line-clamp-2 min-h-[44px] text-base font-semibold leading-snug ${titleColor}`}
        >
          {project.title}
        </h3>

        <p
          className={`mt-2 line-clamp-3 min-h-[60px] text-xs leading-5 ${secondaryText}`}
        >
          {description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="mt-4 min-h-[58px]">
          <div className="flex flex-wrap content-start gap-1.5">
            {project.tech.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className={`rounded-lg border px-2 py-1 text-[10px] ${isDark
                  ? "border-white/[0.07] bg-white/[0.025] text-white/55"
                  : "border-neutral-200 bg-neutral-50 text-neutral-600"
                  }`}
              >
                {tech}
              </span>
            ))}

            {project.tech.length > 4 && (
              <span className={`px-1 py-1 text-[10px] ${mutedText}`}>
                +{project.tech.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* CARD FOOTER */}
        <div
          className={`mt-auto flex min-h-10 shrink-0 items-center justify-between border-t pt-3 ${isDark ? "border-white/[0.07]" : "border-neutral-200"
            }`}
        >
          <span className={`text-[10px] ${mutedText}`}>
            {t.selectedWork}
          </span>

          {isGraphicDesign ? (
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              aria-label={`${t.preview}: ${project.title}`}
            >
              <Eye size={14} />
              {t.preview}
            </button>
          ) : project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.viewProject}: ${project.title}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-500 transition hover:text-blue-500"
            >
              {t.viewProject}
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className={`text-[10px] ${mutedText}`}>
              {t.selectedProject}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function PreviewModal({
  project,
  onClose,
  isDark,
  language,
}) {
  const t = translations[language] || translations.en;

  const localized =
    projectTranslations[language]?.[project?.title] || {};

  const subtitle = localized.subtitle || project?.subtitle;
  const description =
    localized.description || project?.description;

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} preview`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${isDark
              ? "border-white/10 bg-neutral-950"
              : "border-neutral-200 bg-white"
              }`}
          >
            {/* MODAL HEADER */}
            <div
              className={`flex shrink-0 items-center justify-between gap-4 border-b px-4 py-3 sm:px-6 ${isDark
                ? "border-white/[0.07]"
                : "border-neutral-200"
                }`}
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-500">
                  {t.modalLabel}
                </p>

                <h3
                  className={`mt-1 truncate text-sm font-semibold sm:text-base ${isDark ? "text-white" : "text-neutral-900"
                    }`}
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${isDark
                  ? "border-white/10 bg-white/[0.04] text-white/60 hover:border-cyan-400/30 hover:text-white"
                  : "border-neutral-200 bg-neutral-50 text-neutral-500 hover:border-cyan-400/30 hover:text-neutral-900"
                  }`}
              >
                <X size={18} />
              </button>
            </div>

            {/* IMAGE */}
            <div
              className={`flex min-h-0 flex-1 items-center justify-center overflow-auto p-3 sm:p-6 ${isDark ? "bg-neutral-900" : "bg-neutral-100"
                }`}
            >
              <img
                src={project.image}
                alt={`${project.title} full preview`}
                className="max-h-[calc(92vh-150px)] max-w-full object-contain"
              />
            </div>

            {/* MODAL FOOTER */}
            <div
              className={`flex shrink-0 flex-col gap-1 border-t px-4 py-3 sm:px-6 ${isDark
                ? "border-white/[0.07]"
                : "border-neutral-200"
                }`}
            >
              <p
                className={`text-xs font-medium ${isDark ? "text-white/80" : "text-neutral-800"
                  }`}
              >
                {subtitle}
              </p>

              <p
                className={`text-xs leading-relaxed ${isDark ? "text-white/40" : "text-neutral-500"
                  }`}
              >
                {description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePreview, setActivePreview] = useState(null);

  const carouselRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { language, theme } = usePreferences();

  const isDark = theme === "dark";
  const t = translations[language] || translations.en;

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
        (project) => project.category === activeCategory
      );

  const selectCategory = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);

    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  const moveCarousel = (direction) => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction * 340,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    if (!carouselRef.current) return;

    const container = carouselRef.current;
    const card = container.querySelector("article");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width + 16;

    setActiveIndex(
      Math.min(
        filteredProjects.length - 1,
        Math.max(
          0,
          Math.round(container.scrollLeft / cardWidth)
        )
      )
    );
  };

  const goToProject = (index) => {
    const container = carouselRef.current;

    if (!container) return;

    const card = container.children[index];

    if (card) {
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  const closePreview = useCallback(() => {
    setActivePreview(null);
  }, []);

  const headingColor = isDark
    ? "text-white"
    : "text-neutral-950";

  const secondaryText = isDark
    ? "text-gray-400"
    : "text-neutral-600";

  const filterContainer = isDark
    ? "border-white/[0.07] bg-white/[0.025]"
    : "border-neutral-200 bg-white";

  const inactiveFilter = isDark
    ? "text-gray-400 hover:bg-white/[0.05] hover:text-white"
    : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900";

  return (
    <section
      id="projects"
      className={`relative overflow-hidden px-4 py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${isDark
        ? "bg-neutral-950 text-white"
        : "bg-neutral-50 text-neutral-950"
        }`}
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute -left-32 top-20 h-72 w-72 rounded-full blur-[110px] ${isDark
            ? "bg-cyan-500/[0.06]"
            : "bg-cyan-400/[0.10]"
            }`}
        />

        <div
          className={`absolute -right-32 bottom-10 h-72 w-72 rounded-full blur-[110px] ${isDark
            ? "bg-indigo-500/[0.07]"
            : "bg-indigo-400/[0.10]"
            }`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* SECTION HEADER */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 8 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.35,
          }}
          className="mb-10 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-cyan-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-500">
              {t.section}
            </span>
          </div>

          <h2
            className={`text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${headingColor}`}
          >
            {t.heading}

            <span className="mt-1 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {t.headingAccent}
            </span>
          </h2>

          <p
            className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${secondaryText}`}
          >
            {t.description}
          </p>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <div
          className={`mb-7 grid grid-cols-2 gap-2 rounded-2xl border p-1.5 sm:grid-cols-4 ${filterContainer}`}
          role="group"
          aria-label="Project categories"
        >
          {categories.map((category) => {
            const active = activeCategory === category.value;

            return (
              <button
                key={category.value}
                type="button"
                onClick={() => selectCategory(category.value)}
                aria-pressed={active}
                className={`flex min-h-12 items-center justify-center rounded-xl px-2 py-3 text-xs font-medium transition-all duration-200 sm:px-3 sm:text-sm ${active
                  ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/10"
                  : inactiveFilter
                  }`}
              >
                {language === "id" ? category.id : category.en}
              </button>
            );
          })}
        </div>

        {/* CAROUSEL HEADER */}
        <div className="mb-4 flex items-center justify-between">
          <p className={`text-xs ${secondaryText}`}>
            {t.showing} {filteredProjects.length} {t.projects}
          </p>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => moveCarousel(-1)}
              aria-label={t.previous}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${isDark
                ? "border-white/[0.07] bg-white/[0.025] text-white/60 hover:border-cyan-400/30 hover:text-cyan-300"
                : "border-neutral-200 bg-white text-neutral-500 hover:border-cyan-400/50 hover:text-blue-600"
                }`}
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              onClick={() => moveCarousel(1)}
              aria-label={t.next}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${isDark
                ? "border-white/[0.07] bg-white/[0.025] text-white/60 hover:border-cyan-400/30 hover:text-cyan-300"
                : "border-neutral-200 bg-white text-neutral-500 hover:border-cyan-400/50 hover:text-blue-600"
                }`}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* HORIZONTAL CAROUSEL */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onPreview={setActivePreview}
              reduceMotion={shouldReduceMotion}
              isDark={isDark}
              language={language}
            />
          ))}
        </div>

        {/* CAROUSEL INDICATORS */}
        {filteredProjects.length > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goToProject(index)}
                  aria-label={`${t.goTo} ${index + 1}`}
                  aria-current={
                    activeIndex === index ? "true" : undefined
                  }
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                    ? "w-6 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
                    : isDark
                      ? "w-1.5 bg-white/20"
                      : "w-1.5 bg-neutral-300"
                    }`}
                />
              ))}
            </div>

            <span
              className={`text-[10px] ${isDark ? "text-gray-500" : "text-neutral-500"
                }`}
            >
              {t.swipe}
            </span>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className={`py-10 text-center text-sm ${secondaryText}`}>
            {t.noProjects}
          </p>
        )}
      </div>

      {/* GRAPHIC DESIGN PREVIEW MODAL */}
      <PreviewModal
        project={activePreview}
        onClose={closePreview}
        isDark={isDark}
        language={language}
      />
    </section>
  );
}
