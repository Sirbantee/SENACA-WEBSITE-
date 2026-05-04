import { useState, useRef, lazy, Suspense } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingCart, X, Eye, Shield, MapPin, CreditCard, Bell, Monitor, Cpu, Truck, ArrowRight, Plus, Check, Search, SlidersHorizontal, Play, Pause, VolumeX, Volume2 } from "lucide-react";
import techBg from "@/assets/tech-bg-command.jpg";
import patternMudcloth from "@/assets/pattern-mudcloth-bw.jpg";
import patternKente from "@/assets/pattern-kente-gold.jpg";
import patternAdinkra from "@/assets/pattern-adinkra-earth.jpg";
import patternShuka from "@/assets/pattern-shuka-blue.jpg";
import techShowcase from "@/assets/tech-showcase.mp4.asset.json";

const Globe3D = lazy(() => import("@/components/Globe3D"));

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  features: string[];
  category: "software" | "hardware" | "intelligence";
  pattern: string;
}

const products: Product[] = [
  { id: "scio-erp", name: "SCIO ERP", tagline: "Enterprise Resource Planning", description: "Manage operations, payroll, deployments, invoicing and compliance from a single intelligent dashboard.", icon: Cpu, features: ["Guard scheduling", "Payroll automation", "Client portal", "Real-time reporting"], category: "software", pattern: patternMudcloth },
  { id: "vigilant", name: "VIGILANT", tagline: "Background Intelligence", description: "AI-powered background screening — criminal records, employment history, financial standing, social footprint.", icon: Eye, features: ["Criminal records", "Employment verify", "Financial screening", "Social analysis"], category: "intelligence", pattern: patternKente },
  { id: "ai-cctv", name: "AI CCTV", tagline: "Intelligent Surveillance", description: "Next-gen CCTV with AI. Detects fire, identifies people, reads number plates, alerts in real-time.", icon: Monitor, features: ["Fire detection", "Facial recognition", "Plate reading", "Anomaly alerts"], category: "hardware", pattern: patternShuka },
  { id: "vms", name: "VMS", tagline: "Video Management", description: "Centralized video management for multi-site ops. Stream, record, playback from thousands of cameras.", icon: Shield, features: ["Multi-site", "Cloud recording", "AI analytics", "Mobile access"], category: "software", pattern: patternAdinkra },
  { id: "tracking", name: "TRACKING", tagline: "Asset Intelligence", description: "GPS-powered tracking for vehicles, assets and personnel. Live location with geofencing and route optimization.", icon: MapPin, features: ["Live GPS", "Geofence alerts", "Route optimization", "Fleet analytics"], category: "hardware", pattern: patternMudcloth },
  { id: "control-logistics", name: "CONTROL LOGISTICS", tagline: "Operations Command", description: "End-to-end logistics for security deployments. Coordinate movements, equipment and incident response.", icon: Truck, features: ["Deployment planning", "Resource allocation", "Incident mapping", "Auto dispatch"], category: "software", pattern: patternKente },
  { id: "slip", name: "SLIP", tagline: "Secure Payments", description: "Compliant payment processing — invoicing, salaries and vendor payments in one seamless flow.", icon: CreditCard, features: ["Invoice automation", "Payroll integration", "Multi-currency", "Reporting"], category: "software", pattern: patternShuka },
  { id: "alerty", name: "ALERTY", tagline: "Emergency Response", description: "Instant alerting and response coordination. Panic buttons, mass notifications, GPS-tracked teams.", icon: Bell, features: ["Panic alerts", "Mass notifications", "Response tracking", "Escalation"], category: "intelligence", pattern: patternAdinkra },
];

const categories = [
  { key: "all", label: "All" },
  { key: "software", label: "Software" },
  { key: "hardware", label: "Hardware" },
  { key: "intelligence", label: "Intelligence" },
];

/* ── Product Card — solid bg, no glass, African pattern banner ── */
const ProductCard = ({ product, isInCart, onToggle }: { product: Product; isInCart: boolean; onToggle: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      className="group relative rounded-xl overflow-hidden bg-[#15001f] border border-white/10 hover:border-gold/40 transition-colors duration-300 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      {/* Pattern banner ~25% */}
      <div className="relative h-20 sm:h-24 overflow-hidden">
        <img src={product.pattern} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-[#15001f]" />
        <span className="absolute top-2.5 right-2.5 text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-black/50 text-gold font-semibold border border-gold/30">
          {product.category}
        </span>
        <div className="absolute -bottom-5 left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary border-[3px] border-[#15001f] flex items-center justify-center shadow-xl">
          <product.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" strokeWidth={1.6} />
        </div>
      </div>

      {/* Body */}
      <div className="pt-8 sm:pt-9 px-4 sm:px-5 pb-4 flex flex-col flex-1">
        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight">{product.name}</h3>
        <p className="text-[11px] uppercase tracking-[0.12em] text-gold/80 mt-0.5 mb-2">{product.tagline}</p>
        <p className="text-xs text-white/55 leading-relaxed mb-3 line-clamp-2 flex-1">{product.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.features.slice(0, 3).map((f, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-white/60 border border-white/10">{f}</span>
          ))}
          {product.features.length > 3 && <span className="text-[10px] px-2 py-0.5 text-white/35">+{product.features.length - 3}</span>}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
          <span className="text-[10px] text-white/35 uppercase tracking-widest">Quote on request</span>
          <motion.button
            onClick={onToggle}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
              isInCart ? "bg-gold/20 text-gold border border-gold/40" : "bg-white/[0.08] text-white/85 border border-white/10 hover:bg-gold/15 hover:text-gold hover:border-gold/40"
            }`}
            whileTap={{ scale: 0.95 }}
          >
            {isInCart ? (<><Check className="w-3 h-3" /> Added</>) : (<><Plus className="w-3 h-3" /> Add</>)}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const ShowDontTellVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) { videoRef.current.play(); setPlaying(true); }
    else { videoRef.current.pause(); setPlaying(false); }
  };

  return (
    <section className="relative py-10 sm:py-14">
      <div className="max-w-6xl mx-auto section-padding">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-caps text-gold mb-2 inline-block">SHOW, DON'T TELL</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            See our tech<br /><span className="gold-accent italic" style={{ fontFamily: "'Times New Roman', serif" }}>in action.</span>
          </h2>
        </motion.div>

        <motion.div
          className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/20 group bg-black"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
        >
          <video
            ref={videoRef}
            src={techShowcase.url}
            className="w-full aspect-video object-cover bg-black"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button onClick={togglePlay} aria-label={playing ? "Pause" : "Play"} className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center hover:bg-gold hover:text-foreground transition-colors">
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"} className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center hover:bg-gold hover:text-foreground transition-colors">
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </motion.div>

        <p className="text-center text-xs sm:text-sm text-white/50 mt-4 max-w-xl mx-auto">
          Browse the products below — every solution you see in the video is available in our stack.
        </p>
      </div>
    </section>
  );
};

const TechSolutions = () => {
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleCart = (product: Product) => {
    if (cart.find((p) => p.id === product.id)) setCart(cart.filter((p) => p.id !== product.id));
    else setCart([...cart, product]);
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeFilter === "all" || p.category === activeFilter;
    const matchesSearch = searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen relative bg-[#08000f]">
      {/* Cinematic command-room background */}
      <div className="fixed inset-0 -z-10">
        <img src={techBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,0,15,0.7) 0%, rgba(8,0,15,0.92) 60%, rgba(8,0,15,0.98) 100%)" }} />
      </div>

      {/* Cart FAB */}
      <motion.button
        onClick={() => setCartOpen(!cartOpen)}
        className="fixed bottom-20 right-5 z-50 w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/40"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open quote cart"
      >
        <ShoppingCart className="w-4 h-4" />
        {cart.length > 0 && (
          <motion.span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold text-[10px] font-bold text-foreground flex items-center justify-center" initial={{ scale: 0 }} animate={{ scale: 1 }} key={cart.length}>
            {cart.length}
          </motion.span>
        )}
      </motion.button>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60" onClick={() => setCartOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm border-l border-white/10 bg-[#0a0014]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="p-5 h-full flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quote Cart ({cart.length})</h3>
                  <button onClick={() => setCartOpen(false)} className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center text-white/60 hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                {cart.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center"><p className="text-white/40 text-xs text-center">Your cart is empty.<br />Browse products and add them.</p></div>
                ) : (
                  <>
                    <div className="flex-1 space-y-2 overflow-y-auto">
                      {cart.map((item) => (
                        <motion.div key={item.id} layout className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-white/[0.04]">
                          <item.icon className="w-4 h-4 shrink-0 text-gold" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-white truncate uppercase">{item.name}</p>
                            <p className="text-[9px] text-white/50 uppercase tracking-wider">{item.tagline}</p>
                          </div>
                          <button onClick={() => setCart(cart.filter((p) => p.id !== item.id))} className="text-white/30 hover:text-red-400"><X className="w-3.5 h-3.5" /></button>
                        </motion.div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <Link to="/contact" className="block w-full py-2.5 rounded-lg bg-gold text-foreground font-semibold text-sm text-center hover:brightness-110 transition-all">
                        Request Quote ({cart.length})
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center pt-16">
        <div className="relative max-w-6xl mx-auto section-padding flex flex-col lg:flex-row items-center gap-8 w-full">
          <motion.div className="flex-1" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.3em] mb-4 text-gold">Senaca · Tech Solutions</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-4" style={{ fontFamily: "'Times New Roman', serif", fontWeight: 400 }}>
              Security,<br /><span className="gold-accent italic">engineered.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/60 max-w-md mb-6 leading-relaxed">
              Eight intelligent platforms. One ecosystem. Trusted by East Africa's most demanding institutions.
            </p>
          </motion.div>
          <motion.div className="flex-1 w-full max-w-sm relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <Suspense fallback={<div className="h-[300px]" />}>
              <Globe3D className="h-[300px] sm:h-[360px] cursor-grab" />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* Show don't tell video */}
      <ShowDontTellVideo />

      {/* Store */}
      <section className="relative pb-20 pt-6">
        <div className="max-w-6xl mx-auto section-padding">
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/[0.06] border border-white/10 text-sm text-white placeholder:text-white/35 outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <SlidersHorizontal className="w-3.5 h-3.5 text-white/40 mr-1" />
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                    activeFilter === cat.key ? "bg-gold text-foreground" : "bg-white/[0.06] text-white/55 hover:text-white border border-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </motion.div>

          <p className="text-xs text-white/40 mb-4">Showing {filteredProducts.length} of {products.length} products</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isInCart={!!cart.find((p) => p.id === product.id)}
                  onToggle={() => toggleCart(product)}
                />
              ))}
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16"><p className="text-white/40 text-sm">No products match your search.</p></div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 sm:py-20">
        <div className="max-w-3xl mx-auto section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3 leading-[1.1]">
              Ready to build your<br /><span className="gold-accent italic" style={{ fontFamily: "'Times New Roman', serif" }}>security stack?</span>
            </h2>
            <p className="text-white/50 mb-6 text-sm max-w-md mx-auto leading-relaxed">
              Select the solutions you need and we'll craft a custom quote tailored to your operations.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-foreground text-sm font-semibold hover:brightness-110 transition-all">
              Talk to an Expert <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TechSolutions;