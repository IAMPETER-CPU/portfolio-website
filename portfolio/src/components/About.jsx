import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import about_pic from "../assets/about_pic.jpg";


function About() {
  const ref = useRef(null);
  // margin moves the trigger point: top: 0.5 * viewport height
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); 

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen bg-blue-50 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-20"
    >
      {/* Left Side Image */}
      <motion.div
        className="flex-1 flex justify-center md:justify-start"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img
          src={about_pic}
          alt="About Me"
          className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-2xl shadow-lg border-4 border-white"
        />
      </motion.div>

      {/* Right Side Text */}
      <motion.div
        className="flex-1 mt-10 md:mt-0 md:pl-10 text-center md:text-left space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          About <span className="text-blue-600">Me</span>
        </h2>

        <p className="text-gray-700 leading-relaxed max-w-lg mx-auto md:mx-0">
          I’m a passionate frontend developer and data analyst dedicated to
          creating visually appealing and data-driven digital experiences.
          I combine creativity with logic — ensuring that every interface I
          build is not just beautiful, but meaningful.
        </p>

        <p className="text-gray-600 leading-relaxed max-w-lg mx-auto md:mx-0">
          With growing expertise in React, Tailwind, and data analytics tools
          like Python and Power BI, I enjoy building things that solve real
          problems. I’m continuously learning and pushing the boundaries of
          design and technology.
        </p>

        <a
          href="#projects"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          View My Work
        </a>
      </motion.div>
    </section>
  );
}

export default About;
