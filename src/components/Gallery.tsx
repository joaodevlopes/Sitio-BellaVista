import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import { Parallax } from "./Parallax";

const items = [
  { src: g1, alt: "Prato autoral", span: "lg:col-span-4 lg:row-span-2 aspect-[3/4]" },
  { src: g3, alt: "Música ao vivo", span: "lg:col-span-5 aspect-[4/3]" },
  { src: g2, alt: "Drink autoral", span: "lg:col-span-3 aspect-[3/4]" },
  { src: g4, alt: "Mesa posta", span: "lg:col-span-8 aspect-[16/9]" },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-32 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Galeria</p>
            <h2 className="font-display text-5xl lg:text-7xl leading-none">
              Fragmentos
              <br />
              <em className="font-light text-gold">de uma noite.</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 auto-rows-[minmax(180px,auto)]">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.08 }}
              className={`overflow-hidden group ${it.span}`}
            >
              <Parallax range={[-2, 5]} className="h-full">
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="h-[115%] w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                />
              </Parallax>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
