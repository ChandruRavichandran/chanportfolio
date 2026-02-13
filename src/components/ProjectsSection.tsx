import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

// const projects = [
//   {
//     title: "Resort Website",
//     description: "Responsive and feature-rich resort website with account management capabilities.",
//     tech: ["React.js", "Node.js", "MongoDB", "CSS"],
//     highlights: "Full-stack implementation with responsive UI & backend integration.",
//   },
//   {
//     title: "Travels Website",
//     description: "Travel booking and information website with a modern, intuitive interface.",
//     tech: ["React.js", "Node.js", "MongoDB", "HTML"],
//     highlights: "Responsive frontend UI integrated with backend booking services.",
//   },
// ];

const projects = [
  {
    title: "Resort Website",
    description: "Responsive and feature-rich resort website...",
    tech: ["React.js", "Node.js", "MongoDB", "CSS"],
    highlights: "Full-stack implementation with responsive UI.",
    link: "https://thewestwindooty.com/" // Added this
  },
  {
    title: "Travels Website",
    description: "Travel booking and information website...",
    tech: ["React.js", "Node.js", "MongoDB", "HTML"],
    highlights: "Responsive frontend UI integrated with backend.",
    link: "https://kanesmithtravels.netlify.app/" // Added this
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-surface-cool">
      <div className=" mx-auto" id="projects1" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">Portfolio</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 "
            >
              <div className="h-48 gradient-primary flex items-center justify-center relative overflow-hidden">
                <span className="font-display font-bold text-3xl text-primary-foreground opacity-80 group-hover:scale-110 transition-transform text-white">
                  {project.title}
                </span>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
      href={project.link} 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <ExternalLink size={18} className="text-[#FFFFFF]" />
    </a>
                                {/* <ExternalLink size={18} className=" text-[#FFFFFF]"  /> */}

                </div>
              </div>
              <div className="p-6 bg-[#FFFFFF]
">
                <h3 className="font-display font-semibold text-lg mb-2 text-card-foreground ">
                  {project.title}</h3>
                <p className="text-body text-sm mb-4">{project.description}</p>
                <p className="text-body text-xs mb-4 italic">{project.highlights}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-medium   bg-indigo-100 text-indigo-700 ">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
