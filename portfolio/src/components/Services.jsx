import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, BarChart2, Cpu } from "lucide-react"; // Example icons

function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  const services = [
    {
      title: "Web Design",
      description: "Creating responsive, user-friendly web interfaces with modern design and smooth interactions.",
      icon: <Code size={32} className="text-blue-600" />,
    },
    {
      title: "Data Analysis",
      description: "Analyzing data to extract insights and create visually appealing dashboards for decision-making.",
      icon: <BarChart2 size={32} className="text-blue-600" />,
    },
    {
      title: "Machine Learning",
      description: "Building intelligent models to solve real-world problems using Python and ML frameworks.",
      icon: <Cpu size={32} className="text-blue-600" />,
    },
  ];

  return (
    <section
      id="services"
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
        My <span className="text-blue-600">Services</span>
      </motion.h2>

      {/* Services Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transform transition"
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
            <p className="text-gray-700 text-sm">{service.description}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;
