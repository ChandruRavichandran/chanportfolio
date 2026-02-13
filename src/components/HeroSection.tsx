import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import profileImg from "../assets/profile.jpeg";
import Resume from "../assets/ChanResume.pdf";

const HeroSection = () => {

  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent-yellow/20 rounded-full blur-3xl animate-blob-morph" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-20 h-20 gradient-accent blob-shape animate-float opacity-40" />

      <div className=" mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10" id="home1">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block gradient-accent rounded-full px-4 py-1.5 text-sm font-semibold text-foreground mb-6 text-[#FFFFFF]">
            {/* 👋  */}
            Hello, I'm
          </span>
          <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl leading-tight mb-4">
            Chandru
            <br />
            Ravichandran
          </h1>
          <p className="text-xl md:text-2xl text-[#1D4ED8] font-display font-semibold text-primary mb-4">
            React.js Developer
          </p>
          <p className="text-body text-lg max-w-md mb-8 text-[#838798]
 ">
            Building responsive, interactive, and scalable web applications with 2+ years of industry experience.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="gradient-primary rounded-full px-8 py-3 text-primary-foreground font-semibold flex items-center gap-2 text-[#FFFFFF]
 hover:shadow-xl transition-shadow"
            >
              View Portfolio <ArrowRight size={18} />
            </a>
    <a href={Resume}  target="_blank" rel="noopener noreferrer" className="rounded-full px-8 py-3 border-2 border-primary text-[#1D4ED8] font-semibold flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors">
              Download CV
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            <div>
              <span className="heading-display text-3xl text-primary  text-[#1D4ED8]">2+</span>
              <p className="text-body text-sm  text-[#838798]">Years Experience</p>
            </div>
            <div>
              <span className="heading-display text-3xl text-accent-yellow">10+</span>
              <p className="text-body text-sm  text-[#838798]">Projects Completed</p>
            </div>
          </div>
        </motion.div>

        {/* Image */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative">
            <div className="w-72 h-72 md:w-96 md:h-96 gradient-accent blob-shape animate-blob-morph absolute inset-0 m-auto" />
            <img
              src={profileImg}
              alt="Chandru Ravichandran"
              className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-cover blob-shape"
            />
          </div>
        </motion.div> */}

{/* import { motion } from "framer-motion"; */}


<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ 
    duration: 0.7, 
    delay: 0.2,
    ease: "easeOut" 
  }}
  className="relative flex justify-center"
>
  <div className="relative">
    {/* Background Blob */}
    <motion.div 
      // This replaces your CSS 'animate-blob-morph'
      animate={{
        borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "30% 70% 41% 59% / 67% 35% 65% 33%", "42% 58% 70% 30% / 45% 45% 55% 55%"],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="w-72 h-72 md:w-96 md:h-96 gradient-accent absolute inset-0 m-auto " 
     
      style={{ zIndex: 0 }}
    />

    {/* Profile Image */}
    <img
      src={profileImg}
      alt="Chandru Ravichandran"
      className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-cover blob-shape"
      // Ensure .blob-shape in your CSS doesn't have a 'transition' property
    />
  </div>
</motion.div>


      </div>
    </section>
  );
};

export default HeroSection;
