import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function handleSubmit(e) {
    e.preventDefault(); // prevents default browser refresh
    console.log("Form submitted!");
}


function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  return (
    <section
      id="contact"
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
        Get in <span className="text-blue-600">Touch</span>
      </motion.h2>

      {/* Contact Form */}
      <motion.form
        className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <textarea
          placeholder="Message"
          rows={5}
          className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </motion.form>

      {/* Contact Links */}
      <motion.div
        className="mt-8 flex flex-col sm:flex-row gap-6 justify-center items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        <a
          href="mailto:your.email@example.com"
          className="text-blue-600 hover:underline"
        >
          Email
        </a>
        <a
          href="https://wa.me/1234567890"
          className="text-blue-600 hover:underline"
          target="_blank"
        >
          WhatsApp
        </a>
        <a
          href="https://www.linkedin.com/in/yourprofile"
          className="text-blue-600 hover:underline"
          target="_blank"
        >
          LinkedIn
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
