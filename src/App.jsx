import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================================================
   PROJECT DATA
========================================================= */

const projectsData = [
  {
    title: "Jaya Abadi E-Commerce Ecosystem",
    shortTitle: "Jaya Abadi E-Commerce",
    desc: "Android E-Commerce + Market Basket Analysis",
    category: "Featured Project",

    detail:
      "Ekosistem aplikasi e-commerce berbasis Android yang terdiri dari Customer App dan Admin App. Sistem dilengkapi product recommendation menggunakan Market Basket Analysis serta integrasi Midtrans Payment Gateway.",

    cover: "/images/ic_ja_full.png",

    images: [
      "/images/Halaman Home.png",
      "/images/Detail Produk.png",
      "/images/Halaman Keranjang.png",
      "/images/checkout.png",
      "/images/pembayaran.png",
      "/images/Halaman Lihat Pesanan-2.png",
    ],

    github: "https://github.com/v1nnz-s/JayaAbadi",

    tech: [
      "Kotlin",
      "Firebase",
      "Firestore",
      "Midtrans",
      "REST API",
      "Market Basket Analysis",
    ],

    features: [
      "User authentication",
      "Product catalog",
      "Product search",
      "Product categories",
      "Shopping cart",
      "Checkout",
      "Midtrans payment integration",
      "Order tracking",
      "Product recommendation",
      "Admin product management",
      "Order management",
      "Sales reporting",
    ],

    contribution: [
      "Mengembangkan aplikasi Android menggunakan Kotlin",
      "Mengimplementasikan Firebase Authentication",
      "Mengelola data produk dan transaksi menggunakan Cloud Firestore",
      "Mengembangkan fitur search, cart, checkout, dan order",
      "Mengintegrasikan Midtrans Payment Gateway",
      "Mengimplementasikan Market Basket Analysis",
      "Mengembangkan sistem rekomendasi produk berdasarkan pola transaksi",
      "Mengembangkan aplikasi admin untuk pengelolaan produk dan pesanan",
      "Melakukan debugging dan pengujian fitur aplikasi",
    ],
  },

  {
    title: "Jaya Abadi Admin App",
    shortTitle: "Admin App",
    desc: "Admin Dashboard & E-Commerce Management",

    detail:
      "Aplikasi Android untuk administrator dalam mengelola produk, pengguna, pesanan, dan laporan penjualan pada ekosistem Jaya Abadi.",

    cover: "/images/ic_ja.png",

    images: [
      "/images/admin1.png",
      "/images/admin2.png",
      "/images/admin3.png",
      "/images/admin4.png",
      "/images/admin5.png",
    ],

    github: "https://github.com/v1nnz-s/AdminApp",

    tech: ["Kotlin", "Firebase", "Firestore", "MPAndroidChart"],

    features: [
      "Product management",
      "Order management",
      "User management",
      "Sales report",
      "Order status management",
      "Sales statistics",
    ],

    contribution: [
      "Mengembangkan interface aplikasi admin",
      "Menghubungkan aplikasi dengan Firebase",
      "Mengembangkan pengelolaan produk",
      "Mengembangkan pengelolaan pesanan",
      "Mengembangkan laporan penjualan",
      "Mengimplementasikan visualisasi data penjualan",
    ],
  },
];

/* =========================================================
   SOCIAL LINKS
   GANTI URL SESUAI AKUN KAMU
========================================================= */

const socialLinks = {
  github: "https://github.com/v1nnz-s",
  linkedin: "https://www.linkedin.com/in/USERNAME/",
  instagram: "https://www.instagram.com/USERNAME/",
  email: "mailto:suryasaputraasw@gmail.com",
};

/* =========================================================
   ICON COMPONENTS
========================================================= */

function GithubIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-2.1c-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.77 1.08.77 2.18v3.23c0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.38 4.28 5.48v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V8.99H3.56v11.46ZM22.22 0H1.78C.8 0 .01.78.01 1.75v20.5C.01 23.22.8 24 1.78 24h20.44c.98 0 1.77-.78 1.77-1.75V1.75C23.99.78 23.2 0 22.22 0Z" />
    </svg>
  );
}

function InstagramIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ExternalIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
    </svg>
  );
}

function ArrowIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  const [hoveredProject, setHoveredProject] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(0);

  /* =======================================================
     HOVER SLIDESHOW
  ======================================================= */

  useEffect(() => {
    if (!hoveredProject) return;

    const project = projectsData.find(
      (project) => project.title === hoveredProject
    );

    if (!project) return;

    const interval = setInterval(() => {
      setHoverIndex(
        (previous) => (previous + 1) % project.images.length
      );
    }, 1400);

    return () => clearInterval(interval);
  }, [hoveredProject]);

  /* =======================================================
     ESCAPE KEY
  ======================================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!selectedProject) return;

      if (event.key === "Escape") {
        setSelectedProject(null);
      }

      if (event.key === "ArrowLeft") {
        setCurrentImage((previous) =>
          previous === 0
            ? selectedProject.images.length - 1
            : previous - 1
        );
      }

      if (event.key === "ArrowRight") {
        setCurrentImage((previous) =>
          previous === selectedProject.images.length - 1
            ? 0
            : previous + 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  /* =======================================================
     OPEN PROJECT
  ======================================================= */

  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImage(0);
    setActiveTab("overview");
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white selection:bg-blue-500/30">

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-[#111827]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

          <a
            href="#home"
            className="text-lg font-bold tracking-tight"
          >
            V1nnz<span className="text-blue-400">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-gray-400 md:flex">
            <a
              href="#about"
              className="transition hover:text-white"
            >
              About
            </a>

            <a
              href="#education"
              className="transition hover:text-white"
            >
              Education
            </a>

            <a
              href="#skills"
              className="transition hover:text-white"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="transition hover:text-white"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="transition hover:text-white"
            >
              Contact
            </a>
          </div>

        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6">

        {/* =================================================
            HERO
        ================================================= */}

        <section
          id="home"
          className="flex min-h-screen items-center py-24"
        >
          <div className="grid w-full items-center gap-12 md:grid-cols-[1.4fr_.8fr]">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Available for Software Engineering Opportunities
              </div>

              <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
                Davin Surya
                <br />
                <span className="text-blue-400">
                  Saputra.
                </span>
              </h1>

              <h2 className="mt-5 text-xl font-medium text-gray-300 md:text-2xl">
                Software Engineer
                <span className="mx-2 text-gray-600">|</span>
                Android & Backend Developer
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Fresh graduate Informatika yang berfokus pada
                pengembangan aplikasi, backend integration,
                dan data-driven features.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-medium transition hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  View My Projects
                  <ArrowIcon />
                </a>

                <a
                  href="/CV-Davin-Surya-Saputra.pdf"
                  download
                  className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium text-gray-200 transition hover:bg-white/10"
                >
                  Download CV
                </a>

              </div>

              <div className="mt-10 flex flex-wrap gap-3">

                {[
                  "Kotlin",
                  "Firebase",
                  "REST API",
                  "JavaScript",
                  "React",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-gray-400"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </motion.div>

            {/* PROFILE */}

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="flex justify-center"
            >
              <div className="relative">

                <div className="absolute -inset-6 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white/10 bg-gray-800 shadow-2xl md:h-72 md:w-72">

                  <img
                    src="public/images/profil.jpg"
                    alt="Davin Surya Saputra"
                    className="h-full w-full object-cover object-center"
                  />

                </div>

              </div>
            </motion.div>

          </div>
        </section>

        {/* =================================================
            ABOUT
        ================================================= */}

        <section
          id="about"
          className="scroll-mt-24 py-20"
        >

          <SectionTitle
            number="01"
            title="About Me"
          />

          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">

            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-7">

              <p className="leading-8 text-gray-300">
                Fresh graduate S1 Informatika dengan fokus pada
                software engineering, khususnya pengembangan
                aplikasi Android dan backend integration.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                Berpengalaman membangun aplikasi e-commerce
                menggunakan Kotlin dan Firebase, mengintegrasikan
                REST API dan payment gateway, serta menerapkan
                Market Basket Analysis untuk product recommendation.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                Saat ini saya juga mengembangkan kemampuan
                JavaScript, React, dan Python untuk memperluas
                kemampuan di bidang software development.
              </p>

            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-7">

              <h3 className="mb-5 text-lg font-semibold">
                What I Enjoy Building
              </h3>

              <div className="space-y-4 text-gray-400">

                <div>
                  <span className="text-white">
                    📱 Android Applications
                  </span>
                  <p className="mt-1 text-sm">
                    Mobile applications with Kotlin.
                  </p>
                </div>

                <div>
                  <span className="text-white">
                    ☁️ Backend Integration
                  </span>
                  <p className="mt-1 text-sm">
                    Firebase, REST API and cloud services.
                  </p>
                </div>

                <div>
                  <span className="text-white">
                    📊 Data-driven Features
                  </span>
                  <p className="mt-1 text-sm">
                    Recommendation and transaction analysis.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* =================================================
            EDUCATION
        ================================================= */}

        <section
          id="education"
          className="scroll-mt-24 py-20"
        >

          <SectionTitle
            number="02"
            title="Education"
          />

          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-7">

            <div className="flex flex-col justify-between gap-4 md:flex-row">

              <div>

                <p className="text-sm text-blue-400">
                  2022 — 2026
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Universitas Teknologi Yogyakarta
                </h3>

                <p className="mt-2 text-gray-400">
                  S1 Informatika
                </p>

              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-400">
                Fresh Graduate
              </div>

            </div>

          </div>

        </section>

        {/* =================================================
            SKILLS
        ================================================= */}

        <section
          id="skills"
          className="scroll-mt-24 py-20"
        >

          <SectionTitle
            number="03"
            title="Technical Skills"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            <SkillGroup
              title="Languages"
              items={[
                "Kotlin",
                "Java",
                "JavaScript",
                "Python",
              ]}
            />

            <SkillGroup
              title="Framework & Platform"
              items={[
                "Android",
                "React",
                "Firebase",
                "Vite",
              ]}
            />

            <SkillGroup
              title="Backend & Integration"
              items={[
                "Firestore",
                "Firebase Auth",
                "REST API",
                "Midtrans",
              ]}
            />

            <SkillGroup
              title="Tools"
              items={[
                "Git",
                "GitHub",
                "Android Studio",
                "VS Code",
              ]}
            />

          </div>

        </section>

        {/* =================================================
            FEATURED PROJECT
        ================================================= */}

        <section
          id="projects"
          className="scroll-mt-24 py-20"
        >

          <SectionTitle
            number="04"
            title="Featured Project"
          />

          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            onClick={() => openProject(projectsData[0])}
            onMouseEnter={() => {
              setHoveredProject(projectsData[0].title);
              setHoverIndex(0);
            }}
            onMouseLeave={() => {
              setHoveredProject(null);
            }}
            className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"
          >

            <div className="grid md:grid-cols-2">

              {/* IMAGE */}

              <div className="relative h-[330px] overflow-hidden bg-white">

                <img
                  src={projectsData[0].cover}
                  alt={`${projectsData[0].title} cover`}
                  className={`absolute inset-0 h-full w-full object-contain p-10 transition-all duration-500 ${
                    hoveredProject === projectsData[0].title
                      ? "scale-105 opacity-0"
                      : "opacity-100"
                  }`}
                />

                <img
                  src={projectsData[0].images[hoverIndex]}
                  alt={`${projectsData[0].title} screenshot`}
                  className={`absolute inset-0 h-full w-full object-contain bg-black p-5 transition-all duration-500 ${
                    hoveredProject === projectsData[0].title
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />

                <div className="absolute left-5 top-5 rounded-full border border-blue-400/20 bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300 backdrop-blur">
                  Featured Project
                </div>

              </div>

              {/* CONTENT */}

              <div className="flex flex-col justify-center p-8 md:p-10">

                <p className="text-sm font-medium text-blue-400">
                  Android • E-Commerce • Recommendation
                </p>

                <h3 className="mt-3 text-3xl font-bold">
                  Jaya Abadi
                  <br />
                  E-Commerce Ecosystem
                </h3>

                <p className="mt-5 leading-7 text-gray-400">
                  Ekosistem aplikasi e-commerce yang terdiri
                  dari Customer App dan Admin App, dilengkapi
                  dengan Market Basket Analysis untuk
                  product recommendation dan integrasi
                  Midtrans Payment Gateway.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {projectsData[0].tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="mt-8 flex items-center gap-2 font-medium text-blue-400">
                  View Case Study
                  <ArrowIcon />
                </div>

              </div>

            </div>

          </motion.div>

        </section>

        {/* =================================================
            TECHNICAL HIGHLIGHTS
        ================================================= */}

        <section className="py-20">

          <SectionTitle
            number="05"
            title="Technical Highlights"
          />

          <div className="grid gap-5 md:grid-cols-2">

            <HighlightCard
              icon="📱"
              title="Android Development"
              description="Kotlin, Android Studio, ViewModel, Navigation and ViewBinding."
            />

            <HighlightCard
              icon="☁️"
              title="Backend & Cloud"
              description="Firebase Authentication, Cloud Firestore and Firebase Storage."
            />

            <HighlightCard
              icon="💳"
              title="API Integration"
              description="REST API integration and Midtrans Payment Gateway."
            />

            <HighlightCard
              icon="📊"
              title="Data & Recommendation"
              description="Market Basket Analysis, transaction preprocessing and association rules."
            />

          </div>

        </section>

        {/* =================================================
            OTHER PROJECTS
        ================================================= */}

        <section className="py-20">

          <SectionTitle
            number="06"
            title="Other Projects"
          />

          <div className="grid gap-6 md:grid-cols-2">

            {projectsData.slice(1).map((project) => (

              <ProjectCard
                key={project.title}
                project={project}
                onClick={() => openProject(project)}
                hoveredProject={hoveredProject}
                setHoveredProject={setHoveredProject}
                hoverIndex={hoverIndex}
                setHoverIndex={setHoverIndex}
              />

            ))}

          </div>

        </section>

        {/* =================================================
            CONTACT
        ================================================= */}

        <section
          id="contact"
          className="scroll-mt-24 py-24"
        >

          <div className="rounded-3xl border border-blue-400/10 bg-gradient-to-br from-blue-500/10 to-white/[0.03] p-8 text-center md:p-14">

            <p className="text-sm font-medium text-blue-400">
              GET IN TOUCH
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Let's Build Something
              <span className="text-blue-400">
                {" "}
                Together.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Saya terbuka untuk kesempatan Software Engineer,
              Programmer Intern, Junior Developer, maupun
              kolaborasi project.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <SocialButton
                href={socialLinks.github}
                icon={<GithubIcon />}
                label="GitHub"
              />

              <SocialButton
                href={socialLinks.linkedin}
                icon={<LinkedinIcon />}
                label="LinkedIn"
              />

              <SocialButton
                href={socialLinks.instagram}
                icon={<InstagramIcon />}
                label="Instagram"
              />

              <SocialButton
                href={socialLinks.email}
                icon={<MailIcon />}
                label="Email"
              />

            </div>

            <div className="mt-8">

              <a
                href="/CV-Davin-Surya-Saputra.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-medium transition hover:bg-blue-400"
              >
                Download My CV
              </a>

            </div>

          </div>

        </section>

      </main>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="border-t border-white/5 py-8 text-center text-sm text-gray-500">

        © {new Date().getFullYear()} Davin Surya Saputra.
        Built with React & Vite.

      </footer>

      {/* ===================================================
          PROJECT MODAL
      =================================================== */}

      <AnimatePresence>

        {selectedProject && (

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >

            <motion.div
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-[#111827] shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >

              {/* CLOSE */}

              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-xl text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </button>

              {/* HEADER */}

              <div className="border-b border-white/5 p-7 md:p-9">

                <p className="text-sm font-medium text-blue-400">
                  {selectedProject.shortTitle}
                </p>

                <h2 className="mt-2 pr-12 text-3xl font-bold">
                  {selectedProject.title}
                </h2>

                <p className="mt-3 max-w-3xl text-gray-400">
                  {selectedProject.detail}
                </p>

              </div>

              {/* TABS */}

              <div className="flex overflow-x-auto border-b border-white/5 px-7">

                {[
                  ["overview", "Overview"],
                  ["screenshots", "Screenshots"],
                  ["architecture", "Architecture"],
                ].map(([key, label]) => (

                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`border-b-2 px-4 py-4 text-sm font-medium transition ${
                      activeTab === key
                        ? "border-blue-400 text-blue-400"
                        : "border-transparent text-gray-500 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>

                ))}

              </div>

              <div className="p-7 md:p-9">

                {/* ==========================================
                    OVERVIEW
                ========================================== */}

                {activeTab === "overview" && (

                  <div className="space-y-8">

                    <div>

                      <h3 className="text-xl font-bold">
                        Problem
                      </h3>

                      <p className="mt-3 leading-7 text-gray-400">
                        Proses pembelian sebelumnya masih banyak
                        dilakukan secara langsung di toko sehingga
                        pelanggan belum mendapatkan pengalaman
                        pembelian online yang terintegrasi.
                      </p>

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Solution
                      </h3>

                      <p className="mt-3 leading-7 text-gray-400">
                        Mengembangkan aplikasi e-commerce Android
                        yang memungkinkan pelanggan melihat produk,
                        mencari produk, mengelola keranjang,
                        melakukan checkout, pembayaran online,
                        melihat pesanan, dan mendapatkan rekomendasi
                        produk berdasarkan pola transaksi.
                      </p>

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Key Features
                      </h3>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">

                        {selectedProject.features.map((feature) => (

                          <div
                            key={feature}
                            className="rounded-xl border border-white/5 bg-white/[0.03] p-4 text-sm text-gray-300"
                          >
                            <span className="mr-2 text-blue-400">
                              ✓
                            </span>

                            {feature}

                          </div>

                        ))}

                      </div>

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        My Contribution
                      </h3>

                      <div className="mt-4 space-y-3">

                        {selectedProject.contribution.map(
                          (item) => (

                            <div
                              key={item}
                              className="flex gap-3 text-sm leading-6 text-gray-400"
                            >
                              <span className="text-blue-400">
                                →
                              </span>

                              {item}

                            </div>

                          )
                        )}

                      </div>

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Technology
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-2">

                        {selectedProject.tech.map((tech) => (

                          <span
                            key={tech}
                            className="rounded-lg border border-blue-400/10 bg-blue-400/5 px-3 py-2 text-sm text-blue-300"
                          >
                            {tech}
                          </span>

                        ))}

                      </div>

                    </div>

                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                    >
                      <GithubIcon size={18} />
                      View Source Code
                      <ExternalIcon size={15} />
                    </a>

                  </div>

                )}

                {/* ==========================================
                    SCREENSHOTS
                ========================================== */}

                {activeTab === "screenshots" && (

                  <div>

                    <div className="relative overflow-hidden rounded-2xl bg-black">

                      <img
                        src={
                          selectedProject.images[
                            currentImage
                          ]
                        }
                        alt={`${selectedProject.title} screenshot ${currentImage + 1}`}
                        className="mx-auto h-[420px] w-full object-contain"
                      />

                      <button
                        onClick={() =>
                          setCurrentImage(
                            currentImage === 0
                              ? selectedProject.images.length - 1
                              : currentImage - 1
                          )
                        }
                        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl hover:bg-black/80"
                      >
                        ‹
                      </button>

                      <button
                        onClick={() =>
                          setCurrentImage(
                            currentImage ===
                              selectedProject.images.length - 1
                              ? 0
                              : currentImage + 1
                          )
                        }
                        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl hover:bg-black/80"
                      >
                        ›
                      </button>

                    </div>

                    {/* THUMBNAILS */}

                    <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">

                      {selectedProject.images.map(
                        (image, index) => (

                          <button
                            key={image}
                            onClick={() =>
                              setCurrentImage(index)
                            }
                            className={`overflow-hidden rounded-xl border-2 ${
                              currentImage === index
                                ? "border-blue-400"
                                : "border-transparent"
                            }`}
                          >

                            <img
                              src={image}
                              alt={`Thumbnail ${index + 1}`}
                              className="h-20 w-full object-cover"
                            />

                          </button>

                        )
                      )}

                    </div>

                    <p className="mt-4 text-center text-xs text-gray-500">
                      Gunakan ← → pada keyboard untuk berpindah
                      screenshot.
                    </p>

                  </div>

                )}

                {/* ==========================================
                    ARCHITECTURE
                ========================================== */}

                {activeTab === "architecture" && (

                  <div>

                    <h3 className="text-xl font-bold">
                      System Architecture
                    </h3>

                    <p className="mt-3 leading-7 text-gray-400">
                      Gambaran sederhana hubungan antara Customer
                      App, Admin App, Firebase, payment gateway,
                      dan recommendation system.
                    </p>

                    <div className="mt-8 rounded-2xl border border-white/5 bg-black/20 p-5">

                      <ArchitectureDiagram />

                    </div>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">

                      <ArchitectureItem
                        title="Customer App"
                        description="Android application untuk browsing produk, cart, checkout, payment dan order tracking."
                      />

                      <ArchitectureItem
                        title="Admin App"
                        description="Mengelola produk, pengguna, pesanan dan laporan penjualan."
                      />

                      <ArchitectureItem
                        title="Firebase"
                        description="Authentication, Firestore dan Storage sebagai backend cloud."
                      />

                      <ArchitectureItem
                        title="Recommendation"
                        description="Market Basket Analysis digunakan untuk menemukan hubungan antar produk berdasarkan transaksi."
                      />

                    </div>

                  </div>

                )}

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  );
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

function SectionTitle({ number, title }) {
  return (
    <div className="mb-10">

      <p className="text-sm font-medium text-blue-400">
        {number}
      </p>

      <h2 className="mt-2 text-3xl font-bold md:text-4xl">
        {title}
      </h2>

    </div>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">

      <h3 className="font-semibold">
        {title}
      </h3>

      <div className="mt-4 flex flex-wrap gap-2">

        {items.map((item) => (

          <span
            key={item}
            className="rounded-lg bg-white/5 px-3 py-2 text-sm text-gray-400"
          >
            {item}
          </span>

        ))}

      </div>

    </div>
  );
}

function HighlightCard({
  icon,
  title,
  description,
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-400/20">

      <div className="text-3xl">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-400">
        {description}
      </p>

    </div>
  );
}

function ProjectCard({
  project,
  onClick,
  hoveredProject,
  setHoveredProject,
  hoverIndex,
  setHoverIndex,
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      onMouseEnter={() => {
        setHoveredProject(project.title);
        setHoverIndex(0);
      }}
      onMouseLeave={() => setHoveredProject(null)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03]"
    >

      <div className="relative h-52 overflow-hidden bg-white">

        <img
          src={project.cover}
          alt={`${project.title} cover`}
          className={`absolute inset-0 h-full w-full object-contain p-8 transition ${
            hoveredProject === project.title
              ? "opacity-0"
              : "opacity-100"
          }`}
        />

        <img
          src={project.images[hoverIndex]}
          alt={`${project.title} screenshot`}
          className={`absolute inset-0 h-full w-full object-contain bg-black p-3 transition ${
            hoveredProject === project.title
              ? "opacity-100"
              : "opacity-0"
          }`}
        />

      </div>

      <div className="p-6">

        <p className="text-xs font-medium text-blue-400">
          {project.desc}
        </p>

        <h3 className="mt-2 text-xl font-bold">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-400">
          {project.detail}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">

          {project.tech.slice(0, 4).map((tech) => (

            <span
              key={tech}
              className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-400"
            >
              {tech}
            </span>

          ))}

        </div>

        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-400">
          View Project
          <ArrowIcon size={16} />
        </div>

      </div>

    </motion.div>
  );
}

function ArchitectureItem({
  title,
  description,
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-5">

      <h4 className="font-semibold">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-gray-400">
        {description}
      </p>

    </div>
  );
}

function SocialButton({
  href,
  icon,
  label,
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-gray-300 transition hover:-translate-y-1 hover:bg-white/10 hover:text-white"
    >
      {icon}
      {label}
    </a>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="flex flex-col items-center gap-5">

      <ArchitectureBox
        title="Jaya Abadi Ecosystem"
        subtitle="E-Commerce System"
        active
      />

      <div className="text-gray-600">↓</div>

      <div className="grid w-full gap-4 md:grid-cols-2">

        <ArchitectureBox
          title="Customer App"
          subtitle="Android • Kotlin"
        />

        <ArchitectureBox
          title="Admin App"
          subtitle="Android • Kotlin"
        />

      </div>

      <div className="text-gray-600">↓</div>

      <ArchitectureBox
        title="Firebase"
        subtitle="Authentication • Firestore • Storage"
      />

      <div className="grid w-full gap-4 md:grid-cols-2">

        <ArchitectureBox
          title="Midtrans"
          subtitle="Payment Gateway"
        />

        <ArchitectureBox
          title="Market Basket Analysis"
          subtitle="Transaction → Association → Recommendation"
        />

      </div>

    </div>
  );
}

function ArchitectureBox({
  title,
  subtitle,
  active = false,
}) {
  return (
    <div
      className={`w-full rounded-xl border p-5 text-center ${
        active
          ? "border-blue-400/30 bg-blue-500/10"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >

      <p className="font-semibold">
        {title}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {subtitle}
      </p>

    </div>
  );
}