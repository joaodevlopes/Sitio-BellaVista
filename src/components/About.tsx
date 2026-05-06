import { motion } from "framer-motion";
import about from "@/assets/about.jpg";
import { Parallax } from "./Parallax";

export function About() {
  return (
    <section id="sobre" className="relative py-32 lg:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-6"
        >
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-6">
            Sobre a casa
          </p>
          <h2 className="font-display text-5xl lg:text-7xl leading-[0.95] mb-8">
            Uma <em className="font-light text-gold">tradição</em>
            <br />
            reinterpretada.
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed mb-6 max-w-xl">
            Brell House nasceu da vontade de unir o conforto de uma casa antiga ao
            requinte da gastronomia contemporânea. Cada detalhe — da iluminação
            calorosa à curadoria de vinhos — foi pensado para acolher.
          </p>
          <p className="text-foreground/60 leading-relaxed max-w-xl">
            Localizada em um edifício histórico, a casa abriga restaurante, bar e
            espaços privativos para encontros memoráveis ao longo de todo o ano.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
            {[
              { v: "12", l: "Anos" },
              { v: "4", l: "Ambientes" },
              { v: "200+", l: "Eventos/ano" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl lg:text-5xl text-gold">
                  {s.v}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-foreground/60 mt-2">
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
              alt="Interior da Brell House"
              loading="lazy"
              width={1280}
              height={1600}
              className="h-[115%] w-full object-cover"
            />
          </Parallax>
          <div className="absolute -bottom-6 -left-6 hidden lg:block bg-background border border-gold/40 px-6 py-4">
            <p className="font-display text-gold tracking-widest text-sm">EST. 2013</p>
          </div>
        </div>
      </div>
    </section>
  );
}
