import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Qual a capacidade máxima do sítio?",
    a: "Acomodamos confortavelmente até 200 convidados, com espaços cobertos e áreas externas integradas.",
  },
  {
    q: "Vocês oferecem hospedagem para os noivos?",
    a: "Sim. A suíte de apoio fica reservada para os anfitriões durante todo o evento, com pernoite incluído.",
  },
  {
    q: "É permitido contratar fornecedores externos?",
    a: "Sim, trabalhamos com lista aberta. Também temos parceiros recomendados de confiança.",
  },
  {
    q: "Há estacionamento no local?",
    a: "Contamos com estacionamento gratuito para todos os convidados, com manobrista nos eventos maiores.",
  },
  {
    q: "Em caso de chuva, há plano alternativo?",
    a: "Sim. Todos os ambientes externos possuem cobertura ou plano B em estrutura fechada.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-16 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 grid lg:grid-cols-12 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-2 sm:mb-4">Dúvidas</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-tight sm:leading-none mt-1 sm:mt-2">
            Antes de
            <br />
            <em className="text-moss">reservar.</em>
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
                <AccordionTrigger className="text-left font-display text-xl py-6 hover:text-moss hover:no-underline">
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
