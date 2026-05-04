import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Shield, Camera, AlertTriangle, UserCheck, Search, Briefcase, CheckCircle, Star, ArrowRight, Clock, Users, Globe, MessageCircle } from "lucide-react";
import CrownIcon from "@/components/CrownIcon";
import OspaAwards from "@/components/OspaAwards";
import { WHATSAPP_LINK } from "@/components/WhatsAppButton";
import { TextRotate } from "@/components/ui/text-rotate";
import heroAtrium from "@/assets/hero-atrium.jpg";
import controlRoom from "@/assets/control-room-hero.jpg";
import heroBuilding from "@/assets/hero-building.jpg";
import svcPrivateSecurity from "@/assets/svc-private-security.jpg";
import svcCctvRoom from "@/assets/svc-cctv-room.jpg";
import svcRiskMgmt from "@/assets/svc-risk-mgmt.jpg";
import svcVipProtect from "@/assets/svc-vip-protect.jpg";
import svcBgCheck from "@/assets/svc-bg-check.jpg";
import svcConsult from "@/assets/svc-consult.jpg";
import captainSenaca from "@/assets/captain-senaca.png";
import senacaLogoWhite from "@/assets/senaca-logo-white-bg.jpg";

const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
};

const stats = [
  { value: "22+", label: "Years Experience" },
  { value: "5,128", label: "Guards Trained" },
  { value: "1,000+", label: "Happy Clients" },
];

const services = [
  { icon: Shield, title: "Private Security", desc: "Trained officers in suits or uniform — discreet and disciplined.", image: svcPrivateSecurity, span: "lg:col-span-2 lg:row-span-2", height: "h-[420px] lg:h-full" },
  { icon: Camera, title: "CCTV & Surveillance", desc: "AI monitoring with 24/7 control room ops.", image: svcCctvRoom, span: "lg:col-span-2", height: "h-[200px]" },
  { icon: UserCheck, title: "VIP Protection", desc: "Close protection for executives & dignitaries.", image: svcVipProtect, span: "lg:col-span-2", height: "h-[200px]" },
  { icon: AlertTriangle, title: "Risk Management", desc: "Threat assessments and mitigation strategy.", image: svcRiskMgmt, span: "", height: "h-[200px]" },
  { icon: Search, title: "Background Checks", desc: "Vetting & due-diligence screening.", image: svcBgCheck, span: "", height: "h-[200px]" },
  { icon: Briefcase, title: "Security Consulting", desc: "Frameworks for boards & estates.", image: svcConsult, span: "lg:col-span-2", height: "h-[200px]" },
];

const whyChoose = [
  { icon: Clock, text: "22+ years of proven experience in East Africa" },
  { icon: Users, text: "5,000+ professionally trained security guards" },
  { icon: Camera, text: "Modern technology & 24/7 control room" },
  { icon: Globe, text: "Coverage across Kenya, Uganda, and Tanzania" },
  { icon: CheckCircle, text: "ISO certified quality standards" },
];

const testimonials = [
  { name: "James Mwangi", company: "Equity Holdings", text: "Senaca EA has been our trusted security partner for over 8 years. Their professionalism and attention to detail are unmatched in the region.", rating: 5 },
  { name: "Sarah Ochieng", company: "Safaricom PLC", text: "The transition to Senaca was seamless. Their team understood our needs from day one and delivered beyond expectations.", rating: 5 },
  { name: "David Kamau", company: "KCB Group", text: "We rely on Senaca for all our branches across Kenya. Their control room technology gives us real-time peace of mind.", rating: 5 },
];

const clients = [
  "Equity Bank", "Safaricom", "KCB Group", "Bamburi Cement", "Java House",
  "Naivas", "Stanbic Bank", "Nation Media", "USAID Kenya",
  "British High Commission", "Bidco Africa", "Total Energies",
];

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <div>
      {/* Hero — premium Aelora-style */}
      <motion.section
        ref={heroRef}
        className="relative h-screen max-h-[820px] min-h-[560px] flex items-end overflow-hidden bg-[#1a0420]"
      >
        <motion.img
          src={heroAtrium}
          alt="Premium dark architectural atrium at twilight"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ scale: heroScale }}
        />
        {/* Purple-tinted cinematic gradient — branded & legible */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,4,32,0.55) 0%, rgba(61,4,94,0.35) 30%, rgba(26,4,32,0.92) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 20% 80%, rgba(97,4,94,0.55) 0%, transparent 55%)" }} />
        <div className="absolute inset-0 photo-grain pointer-events-none" />

        {/* Top corner: Est. crown */}
        <motion.div
          className="absolute top-6 left-6 sm:top-8 sm:left-10 flex items-center gap-2 text-primary-foreground/60"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <CrownIcon className="w-3.5 h-3.5 text-gold" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Est. 2002</span>
        </motion.div>

        {/* Top corner: brand line */}
        <motion.div
          className="absolute top-6 right-6 sm:top-8 sm:right-10 hidden sm:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary-foreground/50">Senaca EA · Nairobi</span>
        </motion.div>

        {/* Headline — bottom-left like Aelora */}
        <motion.div className="relative w-full max-w-7xl mx-auto section-padding pb-10 sm:pb-14" style={{ y: heroY }}>
          <motion.div
            className="flex items-center gap-3 mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <span className="block h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-gold" />
            <span
              className="text-primary-foreground font-black tracking-[0.3em] sm:tracking-[0.35em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ textShadow: "0 0 40px rgba(255,200,80,0.45), 0 0 80px rgba(97,4,94,0.55), 0 4px 12px rgba(0,0,0,0.55)" }}
            >
              SENACA
            </span>
            <span className="block h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-gold/60" />
          </motion.div>

          <motion.p
            className="text-primary-foreground/70 text-xs sm:text-sm mb-3 tracking-wide"
            style={{ fontFamily: "'Times New Roman', serif", fontStyle: "italic" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Securing the future, <span className="gold-accent">now.</span>
          </motion.p>

          <motion.h1
            className="text-primary-foreground leading-[0.95] tracking-tight mb-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Times New Roman', serif", fontWeight: 400 }}
          >
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">We protect</span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl italic gold-accent ml-4 sm:ml-8 md:ml-12">
              <TextRotate
                texts={["what matters.", "your legacy.", "your people.", "the future."]}
                mainClassName="inline-flex"
                splitLevelClassName="overflow-hidden pb-2"
                staggerDuration={0.012}
                rotationInterval={2800}
                transition={{ type: "spring", damping: 26, stiffness: 280 }}
              />
            </span>
          </motion.h1>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <p className="text-primary-foreground/65 text-sm sm:text-base leading-relaxed flex-1 max-w-md">
              Manned guarding, AI surveillance, risk intelligence and VIP protection — trusted by East Africa's most demanding institutions.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-primary-foreground border-b border-primary-foreground/40 pb-1 hover:border-gold/80 hover:text-gold transition-colors whitespace-nowrap"
            >
              Explore Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-primary-foreground/40 to-transparent"
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.section>

      {/* Stats strip */}
      <Section className="bg-primary">
        <div className="max-w-7xl mx-auto section-padding py-8 sm:py-10 grid grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="text-xs sm:text-sm text-primary-foreground/50 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto section-padding grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <span className="label-caps text-primary mb-2 inline-block">ABOUT US</span>
            <h2 className="heading-section mb-3">Trusted Security Partner</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 leading-relaxed">
              Senaca EA has been at the forefront of security solutions in East Africa for over two decades. We combine rigorous training, modern technology, and deep regional expertise to protect what matters most.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">
              From multinational corporations to diplomatic missions, our track record speaks for itself.
            </p>
            <Link to="/about" className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground border-b border-foreground/20 pb-1 hover:border-foreground/60 transition-all">
              Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <motion.div
            className="relative rounded-xl overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img src={heroBuilding} alt="Senaca EA security operations centre" className="w-full h-56 sm:h-72 lg:h-[340px] object-cover" loading="lazy" />
          </motion.div>
        </div>
      </Section>

      {/* Services */}
      <section className="py-10 sm:py-14 bg-secondary">
        <div className="max-w-7xl mx-auto section-padding">
          <Section>
            <span className="label-caps text-primary mb-2 inline-block">WHAT WE DO</span>
            <h2 className="heading-section mb-6">Our Services</h2>
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px] gap-3 sm:gap-4">
            {services.map((svc, i) => (
              <ServiceBento key={svc.title} svc={svc} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary border-b border-primary/30 pb-1 hover:border-primary transition-all">
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <Section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto section-padding grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            className="relative rounded-xl overflow-hidden order-2 lg:order-1"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img src={controlRoom} alt="Security control room" className="w-full h-56 sm:h-72 lg:h-[340px] object-cover" loading="lazy" />
          </motion.div>
          <div className="order-1 lg:order-2">
            <span className="label-caps text-primary mb-2 inline-block">WHY SENACA</span>
            <h2 className="heading-section mb-5">Why Choose Senaca EA</h2>
            <div className="space-y-3">
              {whyChoose.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 group cursor-default"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                >
                  <item.icon className="w-4 h-4 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <p className="text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* OSPA Awards */}
      <Section className="py-10 sm:py-14 bg-secondary">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <span className="label-caps text-gold mb-2 inline-flex items-center gap-2">
                <CrownIcon className="w-3.5 h-3.5 text-gold" /> RECOGNITION
              </span>
              <h2 className="heading-section mb-3">
                10× <span className="gold-accent">OSPA</span><br />Award Winners
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                The Outstanding Security Performance Awards (OSPAs) are the most respected accolades in the global security industry — and Senaca EA has been honoured ten times.
              </p>
              <Link to="/about" className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground border-b border-foreground/20 pb-1 hover:border-gold/60 transition-all">
                Read the full story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <OspaAwards variant="compact" />
            </div>
          </div>
        </div>
      </Section>

      {/* Client Logos Marquee */}
      <section className="py-8 sm:py-12 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto section-padding mb-4">
          <Section>
            <span className="label-caps text-gold mb-1 inline-block">OUR PARTNERS</span>
            <h2 className="heading-section text-primary-foreground">Trusted By Industry Leaders</h2>
          </Section>
        </div>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...clients, ...clients].map((client, i) => (
              <div key={i} className="inline-flex items-center justify-center mx-2 sm:mx-4 px-5 sm:px-7 py-2.5 border border-primary-foreground/15 rounded-full min-w-[140px] sm:min-w-[170px]">
                <span className="font-semibold text-xs sm:text-sm text-primary-foreground/70 whitespace-nowrap">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto section-padding">
          <span className="label-caps text-primary mb-2 inline-block">TESTIMONIALS</span>
          <h2 className="heading-section mb-8 sm:mb-10">What Our Clients Say</h2>

          <div className="grid lg:grid-cols-[1fr_280px] gap-10 items-start">
            <div className="space-y-8 sm:space-y-10 max-w-3xl">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-base sm:text-lg md:text-xl font-medium leading-relaxed mb-3 text-foreground/80">
                  "{t.text}"
                </blockquote>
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
        </div>
      </Section>

      {/* Captain Senaca */}
      <Section className="py-10 sm:py-14 bg-secondary">
        <div className="max-w-7xl mx-auto section-padding grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            className="relative flex justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-primary/8 blur-2xl" />
              <img src={captainSenaca} alt="Captain Senaca" className="relative w-40 sm:w-56 md:w-64 h-auto drop-shadow-2xl" loading="lazy" />
            </div>
          </motion.div>
          <div>
            <span className="label-caps text-primary mb-2 inline-block">MEET CAPTAIN SENACA</span>
            <h2 className="heading-section mb-3">
              Protecting Communities,<br />
              <span className="gold-accent">One Step at a Time</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">
              Captain Senaca represents our commitment to community safety. Explore our futuristic tech solutions — from AI-powered CCTV to enterprise security software.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-3">
              <Link to="/tech-solutions" className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground border-b border-foreground/20 pb-1 hover:border-foreground/60 transition-all">
                Explore Tech Solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <img src={senacaLogoWhite} alt="Senaca EA" className="h-10 sm:h-12 w-auto rounded" loading="lazy" />
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="relative py-14 sm:py-20">
        <img src={controlRoom} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative max-w-3xl mx-auto section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight mb-3 leading-[1.1]">
              Talk to a Real Security Expert
            </h2>
            <p className="text-primary-foreground/60 mb-6 text-sm sm:text-base max-w-md mx-auto">
              Skip the forms. A senior advisor will personally respond — same day, every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-gold text-foreground text-sm font-semibold hover:brightness-110 transition-all">
                Talk to an Expert <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold bg-[#25D366] text-white hover:bg-[#1fb858] transition-colors">
                <MessageCircle className="w-3.5 h-3.5" /> Message on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

/* ── Bento service card ── */
const ServiceBento = ({ svc, index }: { svc: typeof services[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className={`group relative overflow-hidden rounded-xl ${svc.span} ${svc.height} cursor-pointer`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <img
        src={svc.image}
        alt={svc.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0030]/95 via-[#1a0030]/40 to-transparent group-hover:from-primary/95 transition-colors duration-500" />
      <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-1.5">
          <svc.icon className="w-4 h-4 text-gold" strokeWidth={1.8} />
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-semibold">0{index + 1}</span>
        </div>
        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight leading-tight mb-1">{svc.title}</h3>
        <p className="text-xs text-white/70 leading-snug line-clamp-2">{svc.desc}</p>
      </div>
    </motion.div>
  );
};

export default Home;
