import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-end"
    >
      <motion.img
        src={hero}
        alt="Salão principal Brell House"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12 pb-24 lg:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gold text-xs uppercase tracking-[0.4em] mb-6"
        >
          Gastronomia · Drinks · Eventos
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[14vw] leading-[0.9] sm:text-[10vw] lg:text-[8.5rem] uppercase tracking-tight"
        >
          Onde noites <br />
          <span className="italic font-light text-gold">tornam-se</span> memórias
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
        >
          <p className="max-w-md text-foreground/70 text-base leading-relaxed">
            Uma casa atemporal no coração da cidade — cozinha autoral, bar premiado
            e cenários cuidadosamente desenhados para cada ocasião.
          </p>
          <a
            href="#sobre"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground hover:text-gold transition-colors"
          >
            Descobrir
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/40 group-hover:border-gold transition-colors">
              <ArrowDown size={14} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
