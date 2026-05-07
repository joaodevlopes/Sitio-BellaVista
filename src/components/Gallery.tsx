import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import { Parallax } from "./Parallax";

const items = [
  { src: g1, alt: "Casamento ao pôr do sol", span: "lg:col-span-4 lg:row-span-2 aspect-[3/4]" },
  { src: g3, alt: "Festa com luzes pendentes", span: "lg:col-span-5 aspect-[4/3]" },
  { src: g2, alt: "Mesa posta com flores", span: "lg:col-span-3 aspect-[3/4]" },
  { src: g4, alt: "Vista aérea do sítio", span: "lg:col-span-8 aspect-[16/9]" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="galeria" className="relative py-16 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-2 sm:mb-4">Galeria</p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl leading-tight sm:leading-none mt-1 sm:mt-2">
              Memórias
              <br />
              <em className="text-moss">ao ar livre.</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 auto-rows-[minmax(180px,auto)]">
          {items.map((it, i) => (
            <motion.button
              type="button"
              onClick={() => setOpen(i)}
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.08 }}
              className={`overflow-hidden group relative ${it.span}`}
              aria-label={`Abrir foto: ${it.alt}`}
            >
              <Parallax range={[-2, 5]} className="h-full">
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="h-[115%] w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                />
              </Parallax>
              <span className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] bg-foreground/85 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
          >
            <button
              aria-label="Fechar"
              className="absolute top-6 right-6 text-cream hover:text-terracotta"
              onClick={() => setOpen(null)}
            >
              <X size={28} />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              src={items[open].src}
              alt={items[open].alt}
              className="max-h-[88vh] max-w-[92vw] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
