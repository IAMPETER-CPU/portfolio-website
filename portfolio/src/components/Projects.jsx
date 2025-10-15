import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import project from "../assets/project.jpg";

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  // Example projects array
  const projects = [
    {
      title: "Website Project",
      img: project,
      link: "#",
    },
    {
      title: "Excel Dashboard",
      img: project,
      link: "#",
    },
    {
      title: "Machine Learning Model",
      img: project,
      link: "#",
    },
    {
      title: "Portfolio Website",
      img: project,
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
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
        My <span className="text-blue-600">Projects</span>
      </motion.h2>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-blue-50 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
              <a
                href={project.link}
                className="text-blue-600 hover:underline text-sm"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;
