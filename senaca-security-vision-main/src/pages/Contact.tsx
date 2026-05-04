import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import heroGuards from "@/assets/hero-guards.jpg";
import nairobiSkyline from "@/assets/nairobi-skyline.jpg";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+254 700 000 000", href: "tel:+254700000000" },
  { icon: Mail, label: "Email", value: "info@senacaea.co.ke", href: "mailto:info@senacaea.co.ke" },
  { icon: MapPin, label: "Address", value: "Westlands Commercial Centre, Westlands, Nairobi, Kenya" },
  { icon: Clock, label: "Office Hours", value: "Mon – Fri, 8:00 AM – 6:00 PM EAT" },
];

const Contact = () => (
  <div>
    <PageHero badge="CONTACT US" title="Let's Talk Security" description="Whether you need a quote, have questions, or want to discuss a custom security solution — we're here to help." backgroundImage={heroGuards} />

    <section className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto section-padding">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-section mb-1.5">Send Us a Message</h2>
            <p className="text-muted-foreground mb-6 text-sm">We'll respond the same day.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                  <input type="text" placeholder="John Kariuki" className="w-full px-4 py-2.5 rounded-lg bg-secondary text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-ring text-sm border border-border transition-shadow hover:shadow-md" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email</label>
                  <input type="email" placeholder="john@company.co.ke" className="w-full px-4 py-2.5 rounded-lg bg-secondary text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-ring text-sm border border-border transition-shadow hover:shadow-md" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Phone</label>
                <input type="tel" placeholder="+254 700 000 000" className="w-full px-4 py-2.5 rounded-lg bg-secondary text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-ring text-sm border border-border transition-shadow hover:shadow-md" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Service of Interest</label>
                <select className="w-full px-4 py-2.5 rounded-lg bg-secondary text-foreground outline-none focus:ring-2 focus:ring-ring text-sm border border-border transition-shadow hover:shadow-md">
                  <option>Select a service</option>
                  <option>Private Security</option>
                  <option>CCTV & Surveillance</option>
                  <option>Risk Management</option>
                  <option>VIP Protection</option>
                  <option>Background Checks</option>
                  <option>Security Consulting</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Message</label>
                <textarea rows={4} placeholder="Tell us about your security requirements..." className="w-full px-4 py-2.5 rounded-lg bg-secondary text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-2 focus:ring-ring text-sm resize-none border border-border transition-shadow hover:shadow-md" />
              </div>
              <motion.button type="submit" className="btn-primary w-full sm:w-auto" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Send Message</motion.button>
            </form>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="heading-section mb-6">Get in Touch</h2>
            <div className="space-y-5">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 group cursor-default"
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  whileHover={{ x: 3 }}
                >
                  <info.icon className="w-4 h-4 text-primary shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-0.5">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-sm font-medium hover:text-primary transition-colors">{info.value}</a>
                    ) : (
                      <p className="text-sm font-medium">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="mt-6 relative rounded-xl overflow-hidden h-40"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img src={nairobiSkyline} alt="Nairobi" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-5 h-5 text-primary-foreground mx-auto mb-1" />
                  <p className="text-sm text-primary-foreground font-medium">Westlands, Nairobi</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

export default Contact;
