import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    color: "gradient-primary",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "SASS", "TypeScript"],
  },
  {
    title: "Backend",
    color: "gradient-accent",
    skills: ["Node.js", "MongoDB", "MySQL (Basics)"],
  },
  {
    title: "Tools & Others",
    color: "gradient-primary",
    skills: ["GitHub", "MS Office", "React Native (Basics)", "REST APIs"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding scroll-mt-24">
      <div className=" mx-auto" id="skills1">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">Skills</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2">My Tech Stack</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm"
            >
              <h3 className="font-display font-semibold text-lg mb-6 text-card-foreground">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium 
             bg-[#f3f4f6]  text-[#838798] 
             hover:bg-[#1D4ED8] hover:text-white 
             transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
