import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // icons for open/close menu

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Toggle function
  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu when resizing back to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // === Detect active section ===
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6, // section must be at least 60% visible to activate
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // === Reusable link style ===
  const linkClass = (id) =>
    `hover:text-blue-600 transition ${
      activeSection === id ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">MyPortfolio</div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <a href="#home" className={linkClass("home")}>Home</a>
          <a href="#about" className={linkClass("about")}>About</a>
          <a href="#works" className={linkClass("works")}>Works</a>
          <a href="#certifications" className={linkClass("certifications")}>Certifications</a>
          <a href="#clients" className={linkClass("clients")}>Clients</a>
          <a href="#services" className={linkClass("services")}>Services</a>
          <a href="#projects" className={linkClass("projects")}>Projects</a>
          <a href="#contact" className={linkClass("contact")}>Contact</a>
        </div>

        {/* Desktop Hire Me Button */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Hire Me
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none z-50"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Overlay (dim background when menu is open) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ease-in-out z-40"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-blue-100/80 backdrop-blur-md shadow-xl transform transition-transform duration-500 ease-in-out z-40
          ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <div className="flex flex-col items-start space-y-6 pt-24 pl-10 text-gray-800 font-medium">
          <a href="#home" className={linkClass("home")} onClick={toggleMenu}>Home</a>
          <a href="#about" className={linkClass("about")} onClick={toggleMenu}>About</a>
          <a href="#works" className={linkClass("works")} onClick={toggleMenu}>Works</a>
          <a href="#certifications" className={linkClass("certifications")} onClick={toggleMenu}>Certifications</a>
          <a href="#clients" className={linkClass("clients")} onClick={toggleMenu}>Clients</a>
          <a href="#services" className={linkClass("services")} onClick={toggleMenu}>Services</a>
          <a href="#projects" className={linkClass("projects")} onClick={toggleMenu}>Projects</a>
          <a href="#contact" className={linkClass("contact")} onClick={toggleMenu}>Contact</a>
          <a
            href="#contact"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            onClick={toggleMenu}
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
