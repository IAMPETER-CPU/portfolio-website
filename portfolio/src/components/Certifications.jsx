import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import certificate from "../assets/certificate.jpg";


function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // fade in on scroll

  // Example certificates array
  const certificates = [
    { name: "Frontend Development", platform: "Coursera", img: "https://via.placeholder.com/150" },
    { name: "Data Analysis with Python", platform: "Udemy", img: "https://via.placeholder.com/150" },
    { name: "Machine Learning Basics", platform: "Google", img: "https://via.placeholder.com/150" },
    { name: "Advanced React", platform: "LinkedIn Learning", img: "https://via.placeholder.com/150" },
  ];

  return (
    <section
      id="certifications"
      ref={ref}
      className="min-h-screen bg-blue-50 flex flex-col items-center justify-center max-w-7xl mx-auto px-6 py-20"
    >
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-12"
      >
        My <span className="text-blue-600">Certifications</span>
      </motion.h2>

      {/* Certificates Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <img
              src={certificate}
              alt={cert.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-900">{cert.name}</h3>
              <p className="text-gray-600 text-sm">{cert.platform}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Certifications;
