import { motion } from "framer-motion";
import { Star, Shield, Users, Clock, Globe } from "lucide-react";
import PageHero from "@/components/PageHero";
import corporateOffice from "@/assets/corporate-office.jpg";
import controlRoom from "@/assets/control-room-hero.jpg";

const clients = [
  "Equity Bank", "Safaricom", "KCB Group", "Bamburi Cement", "Java House",
  "Naivas Supermarkets", "Stanbic Bank", "Nation Media", "USAID Kenya",
  "British High Commission", "Bidco Africa", "Total Energies",
];

const industries = [
  { icon: Shield, title: "Banking & Finance", desc: "Protecting 15+ banking institutions including ATM security, branch guarding, and cash-in-transit." },
  { icon: Users, title: "Diplomatic Missions", desc: "Trusted by embassies and international organizations with high-security protocols." },
  { icon: Clock, title: "Retail & Hospitality", desc: "Securing retail chains, hotels, and restaurants across East Africa." },
  { icon: Globe, title: "Industrial & Manufacturing", desc: "Comprehensive security for factories, warehouses, and logistics hubs." },
];

const testimonials = [
  { name: "James Mwangi", company: "Equity Holdings", text: "Senaca EA has been our trusted security partner for over 8 years. Their professionalism and attention to detail are unmatched.", rating: 5 },
  { name: "Sarah Ochieng", company: "Safaricom PLC", text: "The transition to Senaca was seamless. Their team understood our needs from day one and delivered beyond expectations.", rating: 5 },
  { name: "David Kamau", company: "KCB Group", text: "We rely on Senaca for all our branches across Kenya. Their control room technology gives us real-time peace of mind.", rating: 5 },
  { name: "Alice Mutua", company: "Java House", text: "As a retail chain, we need security we can trust. Senaca's guards are professional, courteous, and always vigilant.", rating: 5 },
  { name: "Robert Ndung'u", company: "Bamburi Cement", text: "Their risk assessment saved us from potential losses. Senaca thinks ahead — exactly what we need in a security partner.", rating: 5 },
  { name: "Grace Akinyi", company: "Nation Media Group", text: "The VIP protection team is exceptional. Discreet, competent, and thoroughly professional at every assignment.", rating: 5 },
];

const Clients = () => (
  <div>
    <PageHero badge="OUR CLIENTS" title="Trusted by Industry Leaders" description="We're proud to serve some of East Africa's most respected organizations across banking, retail, manufacturing, and diplomacy." backgroundImage={corporateOffice} />

    {/* Industries */}
    <section className="py-10 sm:py-14 bg-primary">
      <div className="max-w-6xl mx-auto section-padding">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="label-caps text-gold mb-2 inline-block">SECTORS WE SERVE</span>
          <h2 className="heading-section text-primary-foreground mb-8">Industry Expertise</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              className="group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -3 }}
            >
              <ind.icon className="w-5 h-5 text-gold mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base sm:text-lg font-bold text-primary-foreground mb-1">{ind.title}</h3>
              <p className="text-sm text-primary-foreground/50 leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Client Marquee */}
    <section className="py-10 sm:py-14 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto section-padding mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="label-caps text-primary mb-2 inline-block">OUR PARTNERS</span>
          <h2 className="heading-section">Companies We Protect</h2>
        </motion.div>
      </div>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...clients, ...clients].map((client, i) => (
            <div key={i} className="inline-flex items-center justify-center mx-2 sm:mx-4 px-5 sm:px-7 py-2.5 border border-border rounded-full min-w-[140px] sm:min-w-[170px] hover:border-primary/40 transition-colors">
              <span className="font-semibold text-xs sm:text-sm text-muted-foreground whitespace-nowrap">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="relative py-10 sm:py-14 overflow-hidden">
      <img src={controlRoom} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: "22+", label: "Years Experience" },
            { value: "1,000+", label: "Active Clients" },
            { value: "15+", label: "Industries Served" },
            { value: "3", label: "Countries" },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="text-xs text-primary-foreground/50 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto section-padding">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="label-caps text-primary mb-2 inline-block">TESTIMONIALS</span>
          <h2 className="heading-section mb-8 sm:mb-10">Client Success Stories</h2>
        </motion.div>
        <div className="space-y-8 sm:space-y-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className={`max-w-2xl ${i % 2 === 0 ? "" : "ml-auto"}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex gap-1 mb-2">
                {Array.from({ length: t.rating }).map((_, j) => (<Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />))}
              </div>
              <blockquote className="text-base sm:text-lg font-medium leading-relaxed mb-3 text-foreground/80">"{t.text}"</blockquote>
              <div className="flex items-center gap-3">
                <div className="w-px h-4 bg-primary" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Clients;
