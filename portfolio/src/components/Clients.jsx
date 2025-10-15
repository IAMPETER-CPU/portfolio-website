import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import google from "../assets/google.png";
import shopify from "../assets/shopify.png";
import amazon from "../assets/amazon.png";
import netflix from "../assets/netflix.png";
import airbnb from "../assets/airbnb.png";




function Clients() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // fade in on scroll

  // Example client logos array
  const clients = [
    { name: "Company A", logo: google },
    { name: "Company B", logo: shopify },
    { name: "Company C", logo: netflix },
    { name: "Company D", logo: amazon },
    { name: "Company E", logo: airbnb },
  ];

  return (
    <section
      id="clients"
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
        My <span className="text-blue-600">Clients</span>
      </motion.h2>

      {/* Clients Grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 w-full items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {clients.map((client, index) => (
          <div
            key={index}
            className="flex justify-center items-center p-4 bg-blue-50 rounded-xl shadow hover:scale-105 transform transition"
          >
            <img
              src={client.logo}
              alt={client.name}
              className="max-h-16 object-contain"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Clients;
