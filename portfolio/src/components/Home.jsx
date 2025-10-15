import { motion } from "framer-motion";
import profile_pic from "../assets/profile_pic.jpg";

function Home() {
  return (
    <section
  id="home"
  className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto px-6 pt-24 md:pt-32 pb-20 md:pb-32"
>
  {/* Left Side: Text */}
  <motion.div
    className="flex-1 text-center md:text-left space-y-6"
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 2 }}
  >
    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">
      Hi, I’m <span className="text-blue-600">Micheal</span>
    </h1>

    <h2 className="text-2xl md:text-3xl text-gray-700 font-semibold">
      Frontend Developer | Data Analyst | Data Scientist
    </h2>

    <p className="text-gray-600 max-w-md mx-auto md:mx-0">
      I create interactive, user-focused web experiences and build intelligent data-driven solutions.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
      <a
        href="#contact"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Hire Me
      </a>
      <a
        href="#projects"
        className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
      >
        View Projects
      </a>
    </div>
  </motion.div>

  {/* Right Side: Profile Image */}
  <motion.div
    className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0"
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
  >
    <img
      src={profile_pic}
      alt="Profile_pic"
      className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-lg object-cover border-4 border-blue-500"
    />
  </motion.div>
</section>

  );
}

export default Home;
