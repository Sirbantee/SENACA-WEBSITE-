import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { ospaAwards } from "@/data/ospaAwards";

interface OspaAwardsProps {
  /** Compact = home page preview, full = detailed about-page treatment */
  variant?: "compact" | "full";
}

const OspaAwards = ({ variant = "compact" }: OspaAwardsProps) => {
  const isFull = variant === "full";

  return (
    <div className={`grid ${isFull ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-2"} gap-3 sm:gap-4`}>
      {ospaAwards.map((award, i) => (
        <motion.div
          key={`${award.year}-${award.title}`}
          className="group relative flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-gold/40 transition-all duration-500 hover:shadow-[0_8px_30px_-12px_hsl(var(--gold)/0.25)] cursor-default"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
        >
          {/* Gold accent bar */}
          <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-gold/0 group-hover:bg-gold transition-colors duration-500 rounded-full" />

          <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-500">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold text-gold tracking-wider">{award.year}</span>
              <div className="w-3 h-px bg-border group-hover:w-6 group-hover:bg-gold transition-all duration-500" />
              <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-semibold">{award.category}</span>
            </div>
            <h4 className="text-sm sm:text-base font-bold leading-snug group-hover:text-primary transition-colors duration-300">
              {award.title}
            </h4>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default OspaAwards;
