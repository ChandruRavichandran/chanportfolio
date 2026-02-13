import { Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const responsibilities = [
  "Developed and maintained responsive, interactive web applications",
  "Worked with HTML, CSS, JavaScript, TypeScript, React.js",
  "Built backend logic and database integration using Node.js & MongoDB",
  "Collaborated with cross-functional teams to deliver quality solutions",
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-surface-warm">
      <div className=" mx-auto" id="experience1" >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">Experience</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2">Professional Journey</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border  bg-[#FFFFFF]"
        >
          <div className="flex items-start gap-4 mb-6 ">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
              <Briefcase size={22} className="text-[#FFFFFF]" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-card-foreground">Full Stack Developer</h3>
              <p className="font-display font-medium text-primary  text-[#1D4ED8]">Aweganyz - Ooty</p>
              <p className="text-body text-sm flex items-center gap-1 mt-1">
                <Calendar size={14} /> Aug 2023 - Present
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-body text-sm">
                <span className="w-2 h-2 rounded-full bg-accent-yellow flex-shrink-0 mt-1.5" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
