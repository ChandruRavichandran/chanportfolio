// import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
// import { motion } from "framer-motion";
// import { useState, FormEvent } from "react";

// const ContactSection = () => {
//   const [formData, setFormData] = useState({ name: "", email: "", message: "" });

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     const mailtoLink = `mailto:chandrukraja7@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
//     window.open(mailtoLink);
//   };

//   return (
//     <section id="contact" className="section-padding">
//       <div className="container mx-auto" id="contact1">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-14"
//         >
//           <span className="text-sm font-semibold text-primary uppercase tracking-widest  text-[#1D4ED8]">Contact</span>
//           <h2 className="heading-section text-3xl md:text-4xl mt-2">
//             Got A Project? <span className="text-accent-yellow text-[#EAB308]">Let's Talk</span>
//           </h2>
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
//           {/* Info */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="space-y-6"
//           >
//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
//                 <Mail size={20} className="text-foreground" />
//               </div>
//               <div>
//                 <p className="text-body text-sm">Email</p>
//                 <a href="mailto:chandrukraja7@gmail.com" className="font-medium text-foreground hover:text-primary transition-colors">
//                   chandrukraja7@gmail.com
//                 </a>
//               </div>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
//                 <Phone size={20} className="text-foreground" />
//               </div>
//               <div>
//                 <p className="text-body text-sm">Phone</p>
//                 <a href="tel:9080816573" className="font-medium text-foreground hover:text-primary transition-colors">
//                   9080816573
//                 </a>
//               </div>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
//                 <MapPin size={20} className="text-foreground" />
//               </div>
//               <div>
//                 <p className="text-body text-sm">Location</p>
//                 <p className="font-medium text-foreground">Kotagiri, The Nilgiris, Tamil Nadu</p>
//               </div>
//             </div>

//             <div className="flex gap-4 pt-4">
//               <a
//                 href="https://linkedin.com/in/chandru-ravichandran-b7b334273"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground bg-indigo-100 text-indigo-700"
//               >
//                 <Linkedin size={20} />
//               </a>
//               <a
//                 href="https://github.com/ChandruRavichandran"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground bg-indigo-100 text-indigo-700"
//               >
//                 <Github size={20} />
//               </a>
//             </div>
//           </motion.div>

//           {/* Form */}
//           <motion.form
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             onSubmit={handleSubmit}
//             className="space-y-5"
//           >
//             <input
//               type="text"
//               placeholder="Your Name"
//               required
//               maxLength={100}
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
//             />
//             <input
//               type="email"
//               placeholder="Your Email"
//               required
//               maxLength={255}
//               value={formData.email}
//               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//               className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
//             />
//             <textarea
//               placeholder="Your Message"
//               required
//               maxLength={1000}
//               rows={5}
//               value={formData.message}
//               onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//               className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
//             />
//             <button
//               type="submit"
//               className="gradient-primary rounded-full px-8 py-3.5 text-primary-foreground font-semibold flex items-center gap-2 hover:shadow-xl transition-shadow text-white"
//             >
//               Send Message <Send size={18} />
//             </button>
//           </motion.form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;
import { Mail, Phone, MapPin, Linkedin, Github, Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState, FormEvent, useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const ContactSection = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);

    emailjs
      .sendForm("service_c83pwpu", "template_yiv31tg", formRef.current, "u17ZtR7ZeCOab4JKG")
      .then(() => {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        toast.error("Failed to send message. Please try again.");
      })
      .finally(() => setSending(false));
  };

  return (
    <section id="contact" className="section-padding  scroll-mt-24">
      <div className=" mx-auto" id="contact1">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Contact</span>
          <h2 className="heading-section text-3xl md:text-4xl mt-2">
            Got A Project? <span className="text-accent-yellow text-[#EAB308]">Let's Talk</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                <Mail size={20} className="text-foreground" />
              </div>
              <div>
                <p className="text-body text-sm">Email</p>
                <a href="mailto:chandrukraja7@gmail.com" className="font-medium text-foreground hover:text-primary transition-colors">
                  chandrukraja7@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                <Phone size={20} className="text-foreground" />
              </div>
              <div>
                <p className="text-body text-sm">Phone</p>
                <a href="tel:9080816573" className="font-medium text-foreground hover:text-primary transition-colors">
                  9080816573
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                <MapPin size={20} className="text-foreground" />
              </div>
              <div>
                <p className="text-body text-sm">Location</p>
                <p className="font-medium text-foreground">Kotagiri, The Nilgiris, Tamil Nadu</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://linkedin.com/in/chandru-ravichandran-b7b334273"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground bg-indigo-100 text-indigo-700"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/ChandruRavichandran"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground bg-indigo-100 text-indigo-700"
              >
                <Github size={20} />
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5   text-[#838798]" 
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              maxLength={100}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              maxLength={255}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              maxLength={1000}
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="gradient-primary rounded-full px-8 py-3.5 text-primary-foreground font-semibold flex items-center gap-2 hover:shadow-xl transition-shadow disabled:opacity-60 text-white" 
            >
              {sending ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <>Send Message <Send size={18} /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
