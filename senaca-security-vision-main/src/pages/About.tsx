import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Award, Globe, Shield, Users, CheckCircle, Trophy, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import OspaAwards from "@/components/OspaAwards";
import CrownIcon from "@/components/CrownIcon";
import controlRoom from "@/assets/control-room-hero.jpg";
import teamBriefing from "@/assets/team-briefing.jpg";

const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.section ref={ref} className={className} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.section>
  );
};

const achievements = [
  { value: "22+", label: "Years in Operation" },
  { value: "5,128", label: "Guards Trained" },
  { value: "1,000+", label: "Clients Served" },
  { value: "3", label: "Countries Covered" },
];

const values = [
  { icon: Shield, title: "Integrity", desc: "We operate with the highest ethical standards in every engagement." },
  { icon: Target, title: "Precision", desc: "Every security solution is meticulously planned and executed." },
  { icon: Users, title: "People First", desc: "Our guards are our greatest asset — trained, respected, and empowered." },
  { icon: Globe, title: "Regional Reach", desc: "Operational expertise across Kenya, Uganda, and Tanzania." },
  { icon: Award, title: "Excellence", desc: "ISO certified processes and continuous improvement culture." },
  { icon: CheckCircle, title: "Reliability", desc: "24/7 operations you can depend on, 365 days a year." },
];

const About = () => (
  <div>
    <PageHero badge="ABOUT US" title="Building Trust Since 2002" description="Senaca EA has grown from a Nairobi-based security firm to East Africa's most respected security solutions provider." backgroundImage={teamBriefing} />

    {/* Stats */}
    <section className="bg-primary">
      <div className="max-w-7xl mx-auto section-padding py-8 sm:py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {achievements.map((stat, i) => (
          <motion.div key={i} className="text-center" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
            <p className="text-2xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
            <p className="text-xs text-primary-foreground/50 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Story */}
    <Section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto section-padding grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <span className="label-caps text-primary mb-2 inline-block">OUR STORY</span>
          <h2 className="heading-section mb-3">Two Decades of Excellence</h2>
          <div className="space-y-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <p>Founded in 2002, Senaca EA began with a clear mission: to raise the standard of security services in Kenya. What started as a team of 50 guards has grown into a force of over 5,000 trained professionals.</p>
            <p>Our growth has been driven by an unwavering commitment to professionalism, rigorous training programs, and cutting-edge security technology.</p>
            <p>We believe security is not just about guarding — it's about creating environments where people and businesses thrive with confidence.</p>
          </div>
        </div>
        <motion.div className="relative rounded-xl overflow-hidden" whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }}>
          <img src={controlRoom} alt="Security control room" className="w-full h-56 lg:h-[320px] object-cover" />
        </motion.div>
      </div>
    </Section>

    {/* OSPA Awards — premium showcase */}
    <section className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-b from-background via-secondary/40 to-background">
      {/* Decorative gold orbs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <Section>
          <div className="text-center mb-12 sm:mb-16">
            <span className="label-caps text-gold mb-3 inline-flex items-center gap-2">
              <CrownIcon className="w-3.5 h-3.5 text-gold" /> AWARDS & RECOGNITION
            </span>
            <h2 className="heading-section mb-5">
              Ten-time <span className="gold-accent italic">OSPA</span> Honourees
            </h2>

            {/* Trophy badge */}
            <motion.div
              className="inline-flex items-center gap-5 px-7 py-4 rounded-full bg-gradient-to-r from-primary/95 via-primary to-primary/95 border border-gold/30 shadow-[0_20px_60px_-15px_hsl(var(--gold)/0.4)]"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Trophy className="w-6 h-6 text-gold" />
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-primary-foreground" style={{ fontFamily: "'Times New Roman', serif" }}>10</span>
                <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">Wins</span>
              </div>
              <div className="w-px h-8 bg-primary-foreground/20" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">Across</p>
                <p className="text-sm font-bold text-primary-foreground">6 Categories</p>
              </div>
              <Sparkles className="w-5 h-5 text-gold" />
            </motion.div>

            <p className="mt-8 max-w-3xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
              The <strong className="text-foreground">Outstanding Security Performance Awards</strong> are the most prestigious accolades in the global security industry — independently judged across 15+ countries. Senaca EA's ten wins place us in an exclusive league of East African security providers, spanning contract security, training, technology, leadership, and lifetime achievement.
            </p>
          </div>
        </Section>

        <OspaAwards variant="full" />
      </div>
    </section>

    {/* Values */}
    <Section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto section-padding">
        <span className="label-caps text-primary mb-2 inline-block">OUR VALUES</span>
        <h2 className="heading-section mb-8">What Drives Us</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {values.map((val, i) => (
            <motion.div
              key={i}
              className="group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              whileHover={{ y: -3 }}
            >
              <val.icon className="w-5 h-5 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-base mb-1">{val.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  </div>
);

export default About;
