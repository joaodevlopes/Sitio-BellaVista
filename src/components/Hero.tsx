import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] sm:min-h-[680px] w-full overflow-hidden flex items-center sm:items-end"
    >
      <motion.img
        src={hero}
        alt="Sítio para eventos ao entardecer"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 pb-12 sm:pb-20 lg:pb-28 flex flex-col justify-center sm:justify-end h-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-4 sm:mb-6 font-medium"
        >
          Sítio · Eventos · Natureza
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-[8vw] lg:text-[6.8rem] leading-[1.1] sm:leading-[1] text-foreground"
        >
          Celebre momentos <br />
          <em className="font-normal text-moss">inesquecíveis</em><br className="sm:hidden" /> em meio à natureza
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
        >
          <p className="max-w-md text-foreground/75 text-base leading-relaxed">
            Um refúgio de luz e verde para casamentos, celebrações e encontros que
            ficam para sempre na memória.
          </p>
          <a
            href="https://wa.me/5531971345930?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-moss text-cream text-xs uppercase tracking-[0.25em] hover:bg-terracotta transition-colors"
          >
            Pedir Orçamento
            <ArrowDown size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
