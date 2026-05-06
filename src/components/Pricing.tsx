import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Jantar Íntimo",
    price: "R$ 4.500",
    unit: "/ noite",
    items: ["Até 16 convidados", "Sala privativa", "Menu degustação 5 etapas", "Sommelier"],
  },
  {
    name: "Celebração",
    price: "R$ 12.800",
    unit: "/ evento",
    items: [
      "Até 80 convidados",
      "Salão principal",
      "Open bar 4 horas",
      "Coordenação dedicada",
      "Música ao vivo",
    ],
    featured: true,
  },
  {
    name: "Casamento",
    price: "Sob consulta",
    unit: "",
    items: [
      "Capacidade flexível",
      "Cerimônia + recepção",
      "Cardápio personalizado",
      "Cenografia exclusiva",
    ],
  },
];

export function Pricing() {
  return (
    <section id="precos" className="relative py-32 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-2xl mb-20">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Investimento</p>
          <h2 className="font-display text-5xl lg:text-7xl leading-none">
            Experiências
            <br />
            <em className="font-light text-gold">sob medida.</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-px bg-border">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative bg-background p-10 lg:p-12 ${
                p.featured ? "lg:-my-6 bg-card border-y border-gold/30" : ""
              }`}
            >
              {p.featured && (
                <span className="absolute top-6 right-6 text-[10px] uppercase tracking-[0.3em] text-gold border border-gold/40 px-3 py-1">
                  Mais escolhido
                </span>
              )}
              <h3 className="font-display text-2xl mb-6">{p.name}</h3>
              <div className="flex items-baseline gap-2 mb-10 pb-8 border-b border-border">
                <span className="font-display text-5xl text-gold">{p.price}</span>
                <span className="text-foreground/50 text-sm">{p.unit}</span>
              </div>
              <ul className="space-y-4 mb-10">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-foreground/80">
                    <Check size={16} className="text-gold mt-1 shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#localizacao"
                className={`block text-center py-3 text-xs uppercase tracking-[0.25em] transition-all ${
                  p.featured
                    ? "bg-gold text-background hover:bg-gold-soft"
                    : "border border-foreground/30 hover:border-gold hover:text-gold"
                }`}
              >
                Solicitar proposta
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
