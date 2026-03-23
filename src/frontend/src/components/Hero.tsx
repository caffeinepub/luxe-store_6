import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-primary min-h-[70vh] flex items-center"
      id="hero"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1400x700.jpg')",
        }}
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />

      <div className="relative container mx-auto px-4 lg:px-8 py-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.4em] uppercase text-gold mb-4 font-sans"
          >
            New Collection — 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Dress Your
            <br />
            <em className="not-italic text-gold">World</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-foreground/70 text-lg font-sans mb-10 leading-relaxed"
          >
            Curated luxury clothing and signature fragrances for those who
            define their own elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4"
          >
            <Button
              onClick={scrollToProducts}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-xs tracking-[0.2em] uppercase px-8 py-3 h-auto font-sans font-medium"
              data-ocid="hero.primary_button"
            >
              Shop Collection
            </Button>
            <Button
              variant="outline"
              onClick={scrollToProducts}
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 text-xs tracking-[0.2em] uppercase px-8 py-3 h-auto font-sans font-medium"
              data-ocid="hero.secondary_button"
            >
              Discover More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
