import { Code, Layout, Smartphone, Globe } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "Building interactive UIs with React.js, TypeScript, and modern JavaScript frameworks.",
  },
  {
    icon: Layout,
    title: "Responsive Web Apps",
    description: "Creating pixel-perfect, responsive web applications that work across all devices.",
  },
  {
    icon: Smartphone,
    title: "UI & API Integration",
    description: "Implementing clean UI designs and integrating RESTful APIs for seamless data flow.",
  },
  {
    icon: Globe,
    title: "Full Stack Solutions",
    description: "End-to-end development with Node.js, MongoDB, and modern deployment practices.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-surface-cool">
      <div className=" mx-auto" id="services1">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">Services</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2">What I Offer</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6  bg-[#FFFFFF]">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-primary/20"
            >
              <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={24} className="text-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-3 text-card-foreground">{service.title}</h3>
              <p className="text-body text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
