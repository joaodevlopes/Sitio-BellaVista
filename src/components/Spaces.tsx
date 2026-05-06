import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import bar from "@/assets/space-bar.jpg";
import privateRoom from "@/assets/space-private.jpg";
import terrace from "@/assets/space-terrace.jpg";
import events from "@/assets/space-events.jpg";

const spaces = [
  {
    n: "01",
    name: "O Bar",
    desc: "Coquetelaria autoral em ambiente íntimo, com música ao vivo nas sextas.",
    img: bar,
  },
  {
    n: "02",
    name: "Sala Privativa",
    desc: "Lustres em cristal e mesa para 16 — perfeita para jantares fechados.",
    img: privateRoom,
  },
  {
    n: "03",
    name: "Terraço",
    desc: "Jardim suspenso sob luzes pendentes, aberto durante toda a noite.",
    img: terrace,
  },
  {
    n: "04",
    name: "Salão de Eventos",
    desc: "Pé-direito alto e estrutura completa para casamentos e celebrações.",
    img: events,
  },
];

export function Spaces() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  // horizontal scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <section id="espacos" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="mx-auto max-w-7xl w-full px-6 lg:px-12 mb-10">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">
                Nossos espaços
              </p>
              <h2 className="font-display text-5xl lg:text-7xl leading-none">
                Quatro ambientes,
                <br />
                <em className="font-light text-gold">uma só</em> assinatura.
              </h2>
            </div>
            <p className="text-foreground/50 text-sm hidden md:block max-w-xs">
              Role para descobrir cada cenário —
              <span className="text-gold"> arraste o tempo</span>.
            </p>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 pl-6 lg:pl-12 will-change-transform">
          {spaces.map((s) => (
            <article
              key={s.n}
              className="relative shrink-0 w-[78vw] sm:w-[55vw] lg:w-[38vw] aspect-[4/5] overflow-hidden group"
            >
              <img
                src={s.img}
                alt={s.name}
                loading="lazy"
                width={1280}
                height={1600}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-between">
                <span className="font-display text-gold text-sm tracking-[0.3em]">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-3xl lg:text-4xl mb-3">{s.name}</h3>
                  <p className="text-foreground/70 max-w-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </article>
          ))}
          <div className="shrink-0 w-12" />
        </motion.div>
      </div>
    </section>
  );
}
