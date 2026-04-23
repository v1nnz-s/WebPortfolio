import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const projectsData = [
  {
    title: "Jaya Abadi E-Commerce App",
    desc: "E-commerce Application with Market Basket Analysis",
    detail:
      "Aplikasi e-commerce berbasis Android yang dilengkapi sistem rekomendasi produk menggunakan metode Market Basket Analysis untuk meningkatkan pengalaman pengguna dan potensi penjualan (cross-selling). Serta dilengkapi dengan metode pembayaran online menggunakan Midtrans Payment Gateway",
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
    tech: "Kotlin, Firebase, Midtrans",
  },
  {
    title: "Admin App Jaya Abadi",
    desc: "Admin Application for Jaya Abadi E-Commerce App",
    detail:
      "Aplikasi admin untuk mengelola sistem e-commerce, termasuk produk, pengguna, laporan penjualan dan pesanan secara real-time menggunakan Firebase.",
    cover: "/images/ic_ja.png",
    images: [
      "/images/admin1.png",
      "/images/admin2.png",
      "/images/admin3.png",
      "/images/admin4.png",
      "/images/admin5.png"
    ],
    github: "https://github.com/v1nnz-s/AdminApp",
    tech: "Kotlin, Firebase",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const [hoveredProject, setHoveredProject] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(0);

  // AUTO SLIDE SAAT HOVER
  useEffect(() => {
    if (hoveredProject) {
      const project = projectsData.find(
        (p) => p.title === hoveredProject
      );

      const interval = setInterval(() => {
        setHoverIndex((prev) =>
          (prev + 1) % project.images.length
        );
      }, 1200);

      return () => clearInterval(interval);
    }
  }, [hoveredProject]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur z-50 p-4">
        <div className="max-w-5xl mx-auto flex justify-between">
          <h1 className="font-bold">Portfolio</h1>
          <div className="space-x-4 text-sm">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-24 space-y-16">

        {/* Header */}
        <section className="text-center space-y-4">
          <img
            src="/images/profil.JPG"
            className="w-32 h-32 rounded-full mx-auto border-4 border-white object-cover"
          />
          <h1 className="text-4xl font-bold">Davin Surya Saputra</h1>
          <p className="text-gray-300">Software Engineer</p>
        </section>

        {/* About */}
        <section id="about" className="bg-gray-800 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-3">About Me</h2>
          <p className="text-gray-300">
            Fresh graduate S1 Informatika dengan minat di bidang software engineering, khususnya pengembangan aplikasi dan backend. Memiliki pengalaman dalam membangun aplikasi Android menggunakan Kotlin dan Firebase, serta integrasi REST API dan payment gateway. Memiliki dasar JavaScript dan tertarik mengembangkan kemampuan pada React dan Python. Terbiasa menulis kode yang rapi, melakukan debugging, dan bekerja dalam tim.
          </p>
        </section>

        {/* Skills */}
        <section id="skills">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Kotlin","Java","JavaScript","React","Python","Firebase","REST API","GitHub"].map((skill) => (
              <div key={skill} className="bg-gray-800 p-4 rounded-xl text-center">
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <h2 className="text-2xl font-semibold mb-4">Project</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projectsData.map((proj) => (
              <div
                key={proj.title}
                onMouseEnter={() => {
                  setHoveredProject(proj.title);
                  setHoverIndex(0);
                }}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => {
                  setSelectedProject(proj);
                  setCurrentImage(0);
                }}
                className="bg-gray-800 rounded-2xl cursor-pointer overflow-hidden relative group"
              >
                {/* COVER */}
                <img
                  src={proj.cover}
                  className={`w-full h-40 object-contain bg-white p-4 transition duration-300 ${
                    hoveredProject === proj.title ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* HOVER PREVIEW */}
                <img
                  src={proj.images[hoverIndex]}
                  className={`absolute top-0 left-0 w-full h-40 object-cover transition duration-300 ${
                    hoveredProject === proj.title ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* TEXT */}
                <div className="p-5">
                  <h3 className="font-bold text-lg">{proj.title}</h3>
                  <p className="text-gray-400 text-sm">{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="text-center bg-gray-800 p-8 rounded-2xl">
  <h2 className="text-2xl font-semibold mb-4">Contact</h2>

  {/* EMAIL */}
  <div className="flex justify-center items-center gap-2 text-gray-300 mb-6">
    <FaEnvelope />
    <span>suryasaputraasw@gmail.com</span>
  </div>

  {/* SOCIAL MEDIA */}
  <div className="flex justify-center gap-8 text-2xl">

    {/* Instagram */}
    <a
      href="https://instagram.com/dav.ins/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-pink-500 transition transform hover:scale-110"
    >
      <FaInstagram />
    </a>

    {/* LinkedIn */}
    <a
      href="https://linkedin.com/in/v1nnz/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-blue-500 transition transform hover:scale-110"
    >
      <FaLinkedin />
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/v1nnz-S/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-gray-400 transition transform hover:scale-110"
    >
      <FaGithub />
    </a>

  </div>
</section>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-gray-900 p-6 rounded-2xl max-w-2xl w-full"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* IMAGE */}
              <div className="bg-black p-2 rounded-xl mb-3">
                <img
                  src={selectedProject.images[currentImage]}
                  className="w-full max-h-[400px] object-contain mx-auto"
                />
              </div>

              {/* SLIDER BUTTON */}
              <div className="flex justify-between mb-2">
                <button
                  onClick={() =>
                    setCurrentImage((prev) =>
                      prev === 0
                        ? selectedProject.images.length - 1
                        : prev - 1
                    )
                  }
                >
                  ◀
                </button>
                <button
                  onClick={() =>
                    setCurrentImage((prev) =>
                      prev === selectedProject.images.length - 1
                        ? 0
                        : prev + 1
                    )
                  }
                >
                  ▶
                </button>
              </div>

              {/* DOT */}
              <div className="flex justify-center gap-2 mb-3">
                {selectedProject.images.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i === currentImage ? "bg-blue-400" : "bg-gray-500"
                    }`}
                  />
                ))}
              </div>

              <h3 className="text-xl font-bold">{selectedProject.title}</h3>
              <p className="text-gray-300 text-sm mb-2">
                {selectedProject.detail}
              </p>

              <p className="text-gray-400 text-xs mb-3">
                Tech: {selectedProject.tech}
              </p>

              <div className="flex gap-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  className="text-blue-400"
                >
                  GitHub
                </a>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="bg-blue-500 px-3 py-1 rounded"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}