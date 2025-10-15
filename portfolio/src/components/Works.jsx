import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import web from "../assets/web.jpg";
import powerBi from "../assets/powerBi.jpg";
import ml from "../assets/ml.jpg";




function Works() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // fade in when scrolled to

  return (
    <section
      id="works"
      ref={ref}
      className="min-h-screen bg-white flex flex-col items-center justify-center max-w-7xl mx-auto px-6 py-20"
    >
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-12"
      >
        My <span className="text-blue-600">Works</span>
      </motion.h2>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {/* Example Project Card */}
        <div className="bg-blue-50 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition">
          <img
            src={web}
            alt="Project 1"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Web Development</h3>
            <p className="text-gray-700 text-sm">
              A short description of this web development project, showing skills and technologies used.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition">
          <img
            src={powerBi}
            alt="Project 2"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Analysis</h3>
            <p className="text-gray-700 text-sm">
              Another project example. Could be data analysis, machine learning, or web design.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition">
          <img
            src={ml}
            alt="Project 3"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Machine Learning</h3>
            <p className="text-gray-700 text-sm">
              A third example project to showcase your skills in frontend, data, or ML.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Works;
