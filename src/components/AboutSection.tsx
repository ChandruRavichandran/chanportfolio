import { GraduationCap, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const education = [
  {
    degree: "M.E  Big Data Analytics (Pursuing)",
    period: "2025 - 2027",
    school: "KSR College of Engineering, Tiruchengode, Namakkal, Tamil Nadu",
  },
  {
    degree: "B.E  Computer Science and Engineering (79.5%)",
    period: "2017 - 2021",
    school: "Shree Venkateshwara Hi-Tech Engineering College, Erode, Tamil Nadu",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className=" mx-auto grid md:grid-cols-2 gap-16 items-start"  id="about1">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">About Me</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2 mb-6">
            Building Solutions,
            <br />
            <span className="text-accent-yellow text-[#EAB308]">Not Just Interfaces</span>
          </h2>
          <p className="text-body text-base leading-relaxed mb-6">
            I am a React.js Developer with 2.6 years of experience in building responsive and interactive web applications. I specialize in frontend development using modern JavaScript frameworks and also have experience with backend technologies.
          </p>
          <p className="text-body text-base leading-relaxed">
            My approach combines clean code practices with intuitive design to deliver web applications that users love. I'm passionate about staying up-to-date with the latest technologies and best practices.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display font-semibold text-xl mb-8 flex items-center gap-2  text-[#1D4ED8]">
            <GraduationCap className="text-primary" size={24} />
            Education
          </h3>
          <div className="space-y-6">
            {education.map((edu, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-primary/20 pb-6 last:pb-0">
                <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full gradient-primary" />
                <h4 className="font-display font-semibold text-foreground">{edu.degree}</h4>
                <p className="text-body text-sm flex items-center gap-1 mt-1">
                  <Calendar size={14} /> {edu.period}
                </p>
                <p className="text-body text-sm mt-1">{edu.school}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
