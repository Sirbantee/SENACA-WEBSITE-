import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, GraduationCap, HeartHandshake, Phone, Mail, ArrowRight, Sparkles, Shield, Hammer } from "lucide-react";
import braveMindsHero from "@/assets/brave-minds-hero.jpg";
import patternKente from "@/assets/pattern-kente-gold.jpg";


const pillars = [
  { icon: BookOpen, title: "Education", desc: "Age-appropriate safety curricula that teach kids to recognise, avoid and respond to risks — online and offline." },
  { icon: Shield, title: "Empowerment", desc: "Building confidence, resilience and informed decision-making in every child we reach." },
  { icon: HeartHandshake, title: "Community", desc: "Partnering with families, schools and institutions to create a cohesive safety network around every child." },
];

const ways = [
  {
    n: "01",
    icon: BookOpen,
    title: "Buy our Storybooks",
    sub: "Educate a child while you read",
    body: "Vibrant, engaging stories that weave essential safety lessons into characters kids love — from personal boundaries to navigating the digital world.",
    cta: "30% of every purchase funds education for a child in need.",
  },
  {
    n: "02",
    icon: GraduationCap,
    title: "Enrol in the Brave Minds Program",
    sub: "Our flagship after-school initiative · ages 4–18",
    body: "Hands-on, age-specific modules covering personal safety, cyber hygiene, emotional resilience and basic first aid — taught in a nurturing environment.",
    cta: "Spaces are limited — join the Brave Minds community today.",
  },
  {
    n: "03",
    icon: HeartHandshake,
    title: "Volunteer as an Educator",
    sub: "Share your wisdom",
    body: "We welcome retired soldiers, law enforcement, educators and other skilled professionals to pour their experience into the next generation. We bypass standard age limits for qualified retirees.",
    cta: "Volunteer today — paid roles will follow as the programme expands.",
  },
];

const BraveMinds = () => (
  <div className="bg-background">
    {/* Construction banner */}
    <div className="bg-gold/95 text-foreground text-center py-2 px-4 text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2">
      <Hammer className="w-3.5 h-3.5" /> Brave Minds is under construction — full programme details coming soon.
    </div>

    {/* Hero */}
    <section className="relative min-h-[78vh] flex items-end overflow-hidden bg-[#0a0014]">
      <motion.img
        src={braveMindsHero}
        alt="Children learning safety with a Brave Minds mentor"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,0,16,0.35) 0%, rgba(8,0,16,0.25) 35%, rgba(8,0,16,0.9) 100%)" }} />

      <div className="relative w-full max-w-7xl mx-auto section-padding pb-16 sm:pb-24 pt-24">
        <motion.span
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold mb-4 font-semibold"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Sparkles className="w-3.5 h-3.5" /> A project of Senaca East Africa
        </motion.span>
        <motion.h1
          className="text-white leading-[0.95] tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Times New Roman', serif", fontWeight: 400 }}
        >
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl">Brave Minds.</span>
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl italic gold-accent ml-4 sm:ml-12">Safer Futures.</span>
        </motion.h1>
        <motion.p
          className="text-white/75 text-sm sm:text-base max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Captain Senaca's child safety and security advocacy — protecting minors from harm across digital and physical environments through education, empowerment and community.
        </motion.p>
      </div>
    </section>

    {/* Mission */}
    <section className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto section-padding">
        <div>
          <span className="label-caps text-primary mb-3 inline-block">OUR MISSION</span>
          <h2 className="heading-section mb-5">Protecting Our Future, One Child at a Time</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
            In an increasingly connected world, children face risks that previous generations could scarcely imagine. From online exploitation and digital fraud to everyday physical dangers, the need for proactive safety education has never been greater.
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Captain Senaca was born from this urgent reality — a vigilant guardian steering young minds toward safety, resilience and informed decision-making.
          </p>
        </div>
      </div>
    </section>

    {/* Pillars */}
    <section className="py-14 sm:py-20 bg-secondary">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-10">
          <span className="label-caps text-primary mb-2 inline-block">THREE PILLARS</span>
          <h2 className="heading-section">Education · Empowerment · Community</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="relative overflow-hidden rounded-xl bg-background border border-border p-6 sm:p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <p.icon className="w-5 h-5 text-primary" strokeWidth={1.8} />
              </div>
              <h3 className="text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Three ways to join */}
    <section className="relative py-14 sm:py-20">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-10">
          <span className="label-caps text-gold mb-2 inline-block">JOIN THE MOVEMENT</span>
          <h2 className="heading-section">Three ways to be part of this mission</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {ways.map((w, i) => (
            <motion.div
              key={w.n}
              className="group relative overflow-hidden rounded-xl border border-border bg-background flex flex-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <div className="relative h-24 overflow-hidden">
                <img src={patternKente} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-background" />
                <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-white/90 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm">{w.n}</span>
                <div className="absolute -bottom-5 left-5 w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                  <w.icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
              </div>
              <div className="pt-9 px-5 pb-5 flex flex-col flex-1">
                <h3 className="text-base sm:text-lg font-bold mb-1">{w.title}</h3>
                <p className="text-[11px] uppercase tracking-[0.12em] text-gold/90 font-semibold mb-3">{w.sub}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{w.body}</p>
                <div className="border-t border-border pt-3">
                  <p className="text-xs font-semibold text-primary leading-snug">{w.cta}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Closing CTA */}
    <section className="relative py-16 sm:py-24 bg-primary text-primary-foreground overflow-hidden">
      <img src={patternKente} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" loading="lazy" />
      <div className="relative max-w-3xl mx-auto section-padding text-center">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 leading-tight">
          Together, let us change the world<br /><span className="gold-accent italic" style={{ fontFamily: "'Times New Roman', serif" }}>to make it safer for our children.</span>
        </h2>
        <p className="text-primary-foreground/70 mb-7 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          For inquiries, storybook purchases, or to join the Brave Minds Program, reach out to us directly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="tel:+254724160772" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-foreground text-sm font-semibold hover:brightness-110 transition-all">
            <Phone className="w-3.5 h-3.5" /> +254 724 160 772
          </a>
          <a href="mailto:info@senacaworld.com" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-primary-foreground/30 text-primary-foreground text-sm font-semibold hover:bg-primary-foreground/10 transition-all">
            <Mail className="w-3.5 h-3.5" /> info@senacaworld.com
          </a>
          <Link to="/contact" className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-gold border-b border-primary-foreground/30 pb-1 transition-colors">
            Contact form <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default BraveMinds;