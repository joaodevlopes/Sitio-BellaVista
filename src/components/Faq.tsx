import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Vocês recebem reservas para grupos pequenos?",
    a: "Sim. Mesas para 2 a 10 pessoas podem ser reservadas pelo nosso WhatsApp ou diretamente pelo formulário no site.",
  },
  {
    q: "Qual o tempo mínimo de antecedência para eventos?",
    a: "Recomendamos 30 dias para celebrações e 90 dias para casamentos, garantindo a melhor curadoria.",
  },
  {
    q: "Há estacionamento no local?",
    a: "Oferecemos serviço de manobrista cortesia para todos os hóspedes, sete noites por semana.",
  },
  {
    q: "É possível personalizar o cardápio?",
    a: "Sim. Nosso chef desenvolve menus exclusivos a partir de uma reunião prévia, considerando restrições e preferências.",
  },
  {
    q: "Vocês atendem restrições alimentares?",
    a: "Atendemos opções vegetarianas, veganas, sem glúten e sem lactose com a mesma sofisticação do menu principal.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-32 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 grid lg:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Dúvidas</p>
          <h2 className="font-display text-5xl lg:text-6xl leading-none">
            Antes de
            <br />
            <em className="font-light text-gold">reservar.</em>
          </h2>
        </motion.div>
        <div className="lg:col-span-7">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="text-left font-display text-xl py-6 hover:text-gold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 text-base leading-relaxed pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
