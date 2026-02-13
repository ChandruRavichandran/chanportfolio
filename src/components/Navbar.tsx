import { useState, useEffect } from "react";
import {Fingerprint, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
     id="fullpage1"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className=" mx-auto flex items-center justify-between py-4"  id="fullpage2">
{/* <div className="container mx-auto flex items-center justify-between py-4 text-blue-500"> */}

        <a href="#home" id="" className="font-display text-2xl font-bold text-primary  text-[#1D4ED8]
 hover:text-[#1D4ED8] transition-colors">
          Chandru <span className="text-[#EAB308]">Ravichandran</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8 ">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors text-[#838798]
"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="gradient-accent rounded-full px-6 py-2.5 text-sm font-semibold text-foreground shadow-md hover:shadow-lg transition-shadow"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
  <AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      /* Background changes to solid white when open */
      className="md:hidden bg-white border-t border-gray-100 shadow-xl"
    > 
      <div className="container mx-auto py-8 flex flex-col gap-1 ">

{navLinks.map((link) => (
  <button
    key={link.href}
    onClick={() => {
      setIsOpen(false);

      // wait for menu close animation
      setTimeout(() => {
        const section = document.getElementById(link.href.replace("#", ""));
        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300); // matches framer-motion animation
    }}
    className="flex items-center gap-3 px-6 py-4 text-lg font-semibold text-[#1D4ED8]
               transition-all duration-200 rounded-lg
               hover:bg-blue-50 hover:pl-8 text-left ml-[6%]"
  >
    <Fingerprint size={18} className="text-[#EAB308]" />
    {link.label}
  </button>
))}
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
