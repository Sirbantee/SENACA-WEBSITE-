import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Chatbot from "./Chatbot";
import WhatsAppButton from "./WhatsAppButton";
import footerBg from "@/assets/footer-bg.jpg";
import senacaLogoWhite from "@/assets/senaca-logo-white-bg.jpg";
import senacaLogoPurple from "@/assets/senaca-logo-purple-bg.jpg";
import senacaLogoClean from "@/assets/senaca-logo-clean.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Meet Captain", path: "/tech-solutions" },
  { label: "Brave Minds", path: "/brave-minds" },
  { label: "Clients", path: "/clients" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = !scrolled && !mobileOpen;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${transparent ? "bg-[#1a0420]/40 backdrop-blur-xl border-b border-white/15 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.45)]" : "bg-white/10 backdrop-blur-2xl border-b border-white/20 shadow-[0_8px_32px_-4px_rgba(97,4,94,0.18)]"}`}
        style={{ WebkitBackdropFilter: "blur(24px) saturate(180%)", backdropFilter: "blur(24px) saturate(180%)" }}
      >
        {/* Glass shine highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto section-padding flex items-center justify-between h-14 sm:h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src={transparent ? senacaLogoClean : senacaLogoWhite} alt="Senaca EA — Securing the Future Now" className="h-9 sm:h-10 w-auto rounded transition-opacity duration-300" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  transparent
                    ? location.pathname === link.path
                      ? "text-gold"
                      : "text-white hover:text-gold [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]"
                    : location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+254724160772" className={`text-xs transition-colors flex items-center gap-1.5 ${transparent ? "text-white/80 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}>
              <Phone className="w-3.5 h-3.5" />
              +254 724 160 772
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-semibold hover:brightness-110 transition-all">
              Talk to an Expert
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 ${transparent ? "text-white" : "text-foreground"}`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-border bg-background"
            >
              <nav className="section-padding py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`text-base font-medium ${
                      location.pathname === link.path
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a href="tel:+254724160772" className="text-base text-muted-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +254 724 160 772
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold mt-2"
                >
                  Talk to an Expert
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pt-14 sm:pt-16">{children}</main>

      {/* Footer */}
      <footer className="relative text-primary-foreground overflow-hidden">
        <img src={footerBg} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative max-w-7xl mx-auto section-padding py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div>
              <img src={senacaLogoClean} alt="Senaca EA — Securing the Future Now" className="h-12 w-auto mb-4" />
              <p className="text-sm opacity-60 leading-relaxed">
                Kenya's leading security solutions provider since 2002. Protecting people, assets, and businesses across East Africa.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 label-caps gold-accent">Quick Links</h4>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 label-caps gold-accent">Services</h4>
              <div className="flex flex-col gap-2 text-sm opacity-60">
                <span>Commercial Security</span>
                <span>Banking Security</span>
                <span>CCTV & Surveillance</span>
                <span>VIP Protection</span>
                <span>K9 Services</span>
                <span>Technical Security</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 label-caps gold-accent">Contact</h4>
              <div className="flex flex-col gap-3 text-sm opacity-60">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+254 700 000 000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>info@senacaea.co.ke</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Westlands, Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-40">© 2024 Senaca EA. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm opacity-40 hover:opacity-100 transition-opacity">Privacy Policy</a>
              <a href="#" className="text-sm opacity-40 hover:opacity-100 transition-opacity">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <Chatbot />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;
