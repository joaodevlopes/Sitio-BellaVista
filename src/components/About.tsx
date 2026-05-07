import { motion } from "framer-motion";
import about from "@/assets/about.jpg";
import { Parallax } from "./Parallax";

export function About() {
  return (
    <section id="sobre" className="relative py-16 lg:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-6"
        >
          <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-4 sm:mb-6">
            Nossa história
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl leading-[1.2] sm:leading-[1] mb-6 sm:mb-8">
            Um refúgio que <em className="text-moss">acolhe</em> cada celebração.
          </h2>
          <p className="text-foreground/75 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
            Entre jardins generosos e o som da natureza, nosso sítio foi pensado
            para receber suas pessoas favoritas com simplicidade e elegância.
          </p>
          <p className="text-foreground/60 text-sm sm:text-base leading-relaxed max-w-xl">
            Há mais de uma década, criamos cenários de luz natural, madeira e
            verde — onde cada detalhe respira tranquilidade.
          </p>
          <div className="mt-8 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-6 border-t border-border pt-8 sm:pt-10">
            {[
              { v: "12", l: "Anos" },
              { v: "4", l: "Ambientes" },
              { v: "300+", l: "Eventos" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl sm:text-4xl lg:text-5xl text-moss">
                  {s.v}
                </div>
                <div className="text-[9px] sm:text-xs uppercase tracking-[0.2em] text-foreground/60 mt-2">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="lg:col-span-6 relative">
          <Parallax range={[-3, 6]} className="aspect-[4/5] rounded-sm">
            <img
              src={about}
              alt="Casa rústica do sítio entre vegetação"
              loading="lazy"
              width={1080}
              height={1920}
              className="h-[115%] w-full object-cover"
            />
          </Parallax>
          <div className="absolute -bottom-6 -left-6 hidden lg:block bg-cream border border-moss/30 px-6 py-4 shadow-sm">
            <p className="font-display italic text-moss text-lg">desde 2013</p>
          </div>
        </div>
      </div>
    </section>
  );
}
