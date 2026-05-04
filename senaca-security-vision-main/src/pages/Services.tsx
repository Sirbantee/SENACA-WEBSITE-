import { useRef, lazy, Suspense } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Building2, Landmark, Hotel, Plane, Monitor, Users, ClipboardCheck, Briefcase, Eye, UserCheck, Cpu, MapPin, ScanLine, Zap, Fingerprint, DoorOpen, Bomb, Camera, Dog, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import securityCamera from "@/assets/security-camera.jpg";
import svcCommercial from "@/assets/svc-private-security.jpg";
import svcBanking from "@/assets/svc-banking.jpg";
import svcHospitality from "@/assets/svc-hospitality.jpg";
import svcAviation from "@/assets/svc-aviation.jpg";
import svcCctvControl from "@/assets/svc-cctv-control.jpg";
import serviceGuarding from "@/assets/svc-private-security.jpg";
import svcFrontoffice from "@/assets/svc-frontoffice.jpg";
import serviceVip from "@/assets/svc-vip-protect.jpg";
import svcAlarm from "@/assets/svc-alarm.jpg";
import svcGps from "@/assets/svc-gps.jpg";
import svcScanner from "@/assets/svc-scanner.jpg";
import svcFence from "@/assets/svc-fence.jpg";
import svcBiometric from "@/assets/svc-biometric.jpg";
import svcTurnstile from "@/assets/svc-turnstile.jpg";
import svcExplosive from "@/assets/svc-explosive.jpg";
import svcCctvInstall from "@/assets/svc-cctv-install.jpg";
import svcK9Sniffer from "@/assets/svc-k9-sniffer.jpg";
import svcK9Patrol from "@/assets/svc-k9-patrol.jpg";
import svcFire from "@/assets/svc-fire.jpg";
import captainSenaca from "@/assets/captain-senaca.png";

const Globe3D = lazy(() => import("@/components/Globe3D"));

interface ServiceItem {
  icon: React.ElementType;
  title: string;
  image: string;
  tagline: string;
  desc: string;
}

const commercialServices: ServiceItem[] = [
  { icon: Building2, title: "Commercial Security", image: svcCommercial, tagline: "End-to-end premises protection", desc: "Dedicated security personnel for offices, malls, and commercial complexes with access control and patrol systems." },
  { icon: Landmark, title: "Banking Security", image: svcBanking, tagline: "Vault-grade protection", desc: "Specialized armed and unarmed guards for banks, ATMs, and financial institutions with cash-in-transit support." },
  { icon: Hotel, title: "Hospitality Security", image: svcHospitality, tagline: "Discreet luxury protection", desc: "Trained personnel for hotels, resorts, and event venues — blending seamlessly into hospitality environments." },
  { icon: Plane, title: "Aviation & Freight", image: svcAviation, tagline: "Cargo & terminal security", desc: "KCAA-compliant aviation security for airports, cargo terminals, and freight handling operations." },
  { icon: Monitor, title: "CCTV Controllers", image: svcCctvControl, tagline: "24/7 real-time monitoring", desc: "Professional control room operators monitoring live feeds, managing alarms, and coordinating rapid response." },
  { icon: Shield, title: "Private Security", image: serviceGuarding, tagline: "Discreet & disciplined", desc: "Suited or uniformed officers for 24/7 site protection with incident management and reporting." },
  { icon: ClipboardCheck, title: "Tally Security", image: svcBanking, tagline: "Stock & asset verification", desc: "Inventory control officers for warehouses, retail, and manufacturing — preventing shrinkage and loss." },
  { icon: Briefcase, title: "Front Office Services", image: svcFrontoffice, tagline: "First impressions that secure", desc: "Professional reception and concierge security combining visitor management with access control." },
  { icon: Eye, title: "Covert Officers", image: svcCommercial, tagline: "Invisible but effective", desc: "Plainclothes investigators embedded within your workforce to detect internal threats and theft." },
  { icon: UserCheck, title: "VIP Protection", image: serviceVip, tagline: "Executive close protection", desc: "Trained close protection officers for executives, diplomats, and high-net-worth individuals across East Africa." },
];

const technicalServices: ServiceItem[] = [
  { icon: Cpu, title: "House Alarms", image: svcAlarm, tagline: "Smart intrusion detection", desc: "Wireless and wired alarm systems for residential and commercial properties with 24/7 monitoring response." },
  { icon: MapPin, title: "GPS Tracking", image: svcGps, tagline: "Real-time fleet intelligence", desc: "Vehicle and asset tracking with live dashboards, geo-fencing alerts, and route optimization reporting." },
  { icon: ScanLine, title: "Luggage Scanners", image: svcScanner, tagline: "X-ray screening systems", desc: "High-resolution X-ray scanners for airports, malls, hotels, and government buildings with threat detection AI." },
  { icon: Zap, title: "Electric Fences", image: svcFence, tagline: "High-voltage perimeter defence", desc: "Electric fence installation and maintenance for residential estates, industrial sites, and high-security zones." },
  { icon: Fingerprint, title: "Biometric Access", image: svcBiometric, tagline: "Identity-verified entry", desc: "Fingerprint, facial recognition, and iris scan systems for controlled access points and attendance tracking." },
  { icon: DoorOpen, title: "Turnstiles", image: svcTurnstile, tagline: "Controlled pedestrian flow", desc: "Full-height and waist-height turnstile gates with card, biometric, or QR code integration." },
  { icon: Bomb, title: "Explosive Detection", image: svcExplosive, tagline: "Threat neutralization tech", desc: "Portable and fixed explosive detection equipment for high-risk venues, events, and border security." },
  { icon: Camera, title: "CCTV Installation", image: svcCctvInstall, tagline: "Eyes everywhere", desc: "IP and analog camera systems with night vision, AI analytics, cloud recording, and remote access." },
];

const k9Services: ServiceItem[] = [
  { icon: Dog, title: "Elite Sniffer Dogs", image: svcK9Sniffer, tagline: "Scent-trained detection", desc: "Highly trained detection dogs for narcotics, explosives, and contraband screening at checkpoints and events." },
  { icon: Dog, title: "Patrol Dogs", image: svcK9Patrol, tagline: "Active deterrent patrols", desc: "Handler-led patrol dogs for perimeter security, crowd control, and rapid intruder apprehension." },
];

const fireServices: ServiceItem[] = [
  { icon: Flame, title: "Fire Safety & Suppression", image: svcFire, tagline: "Certified fire protection", desc: "Installation and servicing of fire extinguishers, hose reels, sprinkler systems, smoke detectors, and fire alarm panels — fully NCA & KEBS compliant." },
  { icon: Shield, title: "Trained Firefighter Teams", image: svcFire, tagline: "Rapid emergency response", desc: "On-site and on-call firefighter units for industrial sites, fuel depots, hotels, and commercial complexes — with full PPE and breathing apparatus." },
];

const ServiceCard = ({ svc, index, featured }: { svc: ServiceItem; index: number; featured?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className={`group relative overflow-hidden rounded-xl cursor-pointer ${featured ? "sm:col-span-2 sm:row-span-2 h-[300px] sm:h-full min-h-[320px]" : "h-[180px] sm:h-[200px]"}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
    >
      <img src={svc.image} alt={svc.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0030]/95 via-[#1a0030]/45 to-transparent group-hover:from-primary/95 transition-colors duration-500" />
      <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-1.5">
          <svc.icon className="w-4 h-4 text-gold" strokeWidth={1.8} />
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/60 font-semibold">{svc.tagline}</span>
        </div>
        <h3 className={`font-bold text-white tracking-tight leading-tight mb-1 ${featured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>{svc.title}</h3>
        <p className={`text-white/75 leading-snug ${featured ? "text-sm line-clamp-3 sm:line-clamp-4" : "text-xs line-clamp-2"}`}>{svc.desc}</p>
      </div>
    </motion.div>
  );
};

const BentoGrid = ({ items }: { items: ServiceItem[] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 sm:auto-rows-[200px] gap-3 sm:gap-4">
    {items.map((svc, i) => (
      <ServiceCard key={svc.title} svc={svc} index={i} featured={i % 7 === 0} />
    ))}
  </div>
);

const CategoryHeader = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <motion.div
    className="mb-8 sm:mb-10"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <span className="label-caps text-primary mb-2 inline-block">{number}</span>
    <h2 className="heading-section mb-2">{title}</h2>
    <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">{description}</p>
  </motion.div>
);

const Services = () => (
  <div>
    <PageHero
      badge="OUR SERVICES"
      title="Comprehensive Security Solutions"
      description="From manned guarding to K9 units and advanced technology systems — we deliver end-to-end security tailored to your threat landscape."
      backgroundImage={securityCamera}
    />

    {/* 3D Shield + intro */}
    <section className="py-10 sm:py-14 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto section-padding grid lg:grid-cols-2 gap-6 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-foreground tracking-tight mb-3">
            20+ Services.<br /><span className="gold-accent">One Provider.</span>
          </h2>
          <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-md">
            Commercial guarding, cutting-edge technology, and elite K9 units — all under one roof.
          </p>
        </motion.div>
        <Suspense fallback={<div className="h-[260px] sm:h-[320px]" />}>
          <Globe3D className="h-[260px] sm:h-[320px] cursor-grab" />
        </Suspense>
      </div>
    </section>

    {/* Commercial */}
    <section className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto section-padding">
        <CategoryHeader number="01" title="Commercial Security" description="Trained personnel deployed across corporate, banking, hospitality, aviation, and retail environments." />
        <BentoGrid items={commercialServices} />
      </div>
    </section>

    {/* Technical */}
    <section className="py-10 sm:py-14 bg-secondary">
      <div className="max-w-6xl mx-auto section-padding">
        <CategoryHeader number="02" title="Technical Security" description="Cutting-edge security technology — from biometric access and electric fences to CCTV systems." />
        <BentoGrid items={technicalServices} />
      </div>
    </section>

    {/* K9 */}
    <section className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto section-padding">
        <CategoryHeader number="03" title="K9 Services" description="Elite trained dogs for detection and patrol — a proven deterrent trusted by security forces worldwide." />
        <BentoGrid items={k9Services} />
      </div>
    </section>

    {/* Fire Services */}
    <section className="py-10 sm:py-14 bg-secondary">
      <div className="max-w-6xl mx-auto section-padding relative">
        <CategoryHeader number="04" title="Fire Safety & Suppression" description="Certified fire protection systems and trained firefighter teams — because security isn't complete without fire readiness." />
        <BentoGrid items={fireServices} />
      </div>
    </section>

    {/* Captain Senaca CTA */}
    <section className="relative bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto section-padding py-10 sm:py-14 grid lg:grid-cols-2 gap-6 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="label-caps text-gold mb-2 inline-block">CAPTAIN SENACA</span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-foreground tracking-tight mb-3">The Future of Security</h2>
          <p className="text-primary-foreground/60 mb-5 leading-relaxed text-sm max-w-lg">
            Captain Senaca is our symbol of community protection — inspiring the next generation to value safety, integrity, and service.
          </p>
          <Link to="/contact" className="btn-gold inline-flex items-center gap-2">Talk to an Expert Today</Link>
        </motion.div>
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <img src={captainSenaca} alt="Captain Senaca" className="max-h-[180px] sm:max-h-[240px] w-auto object-contain drop-shadow-2xl" loading="lazy" />
        </motion.div>
      </div>
    </section>
  </div>
);

export default Services;
