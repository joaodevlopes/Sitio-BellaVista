import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Diária Simples",
    price: "R$ 4.500",
    unit: "/ dia",
    items: ["Até 60 convidados", "Salão + jardim", "Cozinha equipada", "Estacionamento"],
  },
  {
    name: "Casamento Completo",
    price: "R$ 18.900",
    unit: "/ evento",
    items: [
      "Até 180 convidados",
      "Cerimônia + recepção",
      "Suíte dos noivos",
      "Coordenação do dia",
      "Estrutura completa",
    ],
    featured: true,
  },
  {
    name: "Evento Corporativo",
    price: "Sob consulta",
    unit: "",
    items: [
      "Capacidade flexível",
      "Wi-Fi e equipamentos AV",
      "Cardápio personalizado",
      "Hospedagem opcional",
    ],
  },
];

export function Pricing() {
  return (
    <section id="precos" className="relative py-16 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-2xl mb-12 lg:mb-20">
          <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-2 sm:mb-4">Pacotes</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl leading-tight sm:leading-none mt-1 sm:mt-2">
            Experiências
            <br />
            <em className="text-moss">sob medida.</em>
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
                p.featured ? "lg:-my-6 bg-card border-y-2 border-moss/40" : ""
              }`}
            >
              {p.featured && (
                <span className="absolute top-6 right-6 text-[10px] uppercase tracking-[0.3em] text-cream bg-moss px-3 py-1">
                  Mais escolhido
                </span>
              )}
              <h3 className="font-display text-2xl mb-6">{p.name}</h3>
              <div className="flex items-baseline gap-2 mb-10 pb-8 border-b border-border">
                <span className="font-display text-5xl text-moss">{p.price}</span>
                <span className="text-foreground/50 text-sm">{p.unit}</span>
              </div>
              <ul className="space-y-4 mb-10">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-foreground/80">
                    <Check size={16} className="text-terracotta mt-1 shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5531971345930?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20proposta."
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-3 text-xs uppercase tracking-[0.25em] transition-all ${
                  p.featured
                    ? "bg-moss text-cream hover:bg-terracotta"
                    : "border border-foreground/30 hover:border-moss hover:text-moss"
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
