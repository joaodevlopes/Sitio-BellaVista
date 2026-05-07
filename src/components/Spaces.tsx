import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import salao from "@/assets/space-bar.jpg";
import deck from "@/assets/space-private.jpg";
import cerimonia from "@/assets/space-terrace.jpg";
import suite from "@/assets/space-events.jpg";

const spaces = [
  {
    n: "01",
    name: "Salão Principal",
    desc: "Pé-direito alto, vigas de madeira e janelões para o jardim — perfeito para receber até 200 convidados.",
    img: salao,
  },
  {
    n: "02",
    name: "Deck da Piscina",
    desc: "Área lounge com piscina de borda infinita e vista para a serra. Ideal para coquetéis ao entardecer.",
    img: deck,
  },
  {
    n: "03",
    name: "Área da Cerimônia",
    desc: "Altar natural sob a copa da árvore centenária, com luz dourada filtrada pelas folhas.",
    img: cerimonia,
  },
  {
    n: "04",
    name: "Suíte de Apoio",
    desc: "Espaço reservado para os noivos e aniversariantes, com conforto, privacidade e vista para o jardim.",
    img: suite,
  },
];

export function Spaces() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const [distance, setDistance] = useState("-72vw");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setDistance("-285vw");
      } else if (window.innerWidth < 1024) {
        setDistance("-140vw");
      } else {
        setDistance("-72vw");
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], ["0vw", distance]);

  return (
    <section id="espacos" ref={ref} className="relative h-[400vh] bg-secondary/40">
      <div className="sticky top-0 h-screen overflow-x-hidden flex flex-col justify-center lg:justify-center">
        <div className="mx-auto max-w-7xl w-full px-6 lg:px-12 mb-6 sm:mb-8 mt-16 sm:mt-20 lg:mt-0">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-2 sm:mb-4">
                Nossos espaços
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl leading-[1.2] sm:leading-[1.1] mt-1 sm:mt-2">
                Quatro ambientes,
                <br />
                <em className="text-moss">uma só</em> história.
              </h2>
            </div>
            <p className="text-foreground/55 text-sm hidden md:block max-w-xs">
              Role para descobrir cada cenário —
              <span className="text-moss"> arraste o tempo</span>.
            </p>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 pl-6 lg:pl-12 will-change-transform">
          {spaces.map((s) => (
            <article
              key={s.n}
              className="relative shrink-0 w-[85vw] sm:w-[55vw] lg:w-[38vw] aspect-[4/5] overflow-hidden group"
            >
              <img
                src={s.img}
                alt={s.name}
                loading="lazy"
                width={1080}
                height={1350}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent" />
              <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-between text-cream">
                <span className="font-display text-cream/90 text-sm tracking-[0.3em]">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-3xl lg:text-4xl mb-3">{s.name}</h3>
                  <p className="text-cream/80 max-w-sm leading-relaxed">{s.desc}</p>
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
