import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, MessageCircle } from "lucide-react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const PHONE = "5531971345930"; // wa.me number

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(80),
  date: z.date({ message: "Escolha a data do evento" }),
  type: z.enum(["Casamento", "Aniversário", "Corporativo", "Outros"]),
  guests: z.number().int().min(10, "Mínimo 10 convidados").max(2000),
});

const types = ["Casamento", "Aniversário", "Corporativo", "Outros"] as const;

export function Contact() {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date | undefined>();
  const [type, setType] = useState<(typeof types)[number] | "">("");
  const [guests, setGuests] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({
      name,
      date,
      type: type || undefined,
      guests: Number(guests),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos.");
      return;
    }
    const d = format(parsed.data.date, "dd/MM/yyyy", { locale: ptBR });
    const message = `Olá! Meu nome é ${parsed.data.name}, gostaria de um orçamento para um ${parsed.data.type} no dia ${d} para aproximadamente ${parsed.data.guests} pessoas.`;
    const url = `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="relative py-16 lg:py-40 bg-secondary/40 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-terracotta text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-2 sm:mb-4">Contato</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-tight sm:leading-none mb-4 sm:mb-6 mt-1 sm:mt-2">
            Vamos
            <br />
            <em className="text-moss">conversar?</em>
          </h2>
          <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
            Conte um pouco sobre o seu evento. Em poucos minutos retornamos pelo
            WhatsApp com uma proposta personalizada.
          </p>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7 bg-background border border-border p-8 lg:p-10 space-y-6 shadow-sm"
        >
          <div className="space-y-2">
            <Label htmlFor="name" className="uppercase text-xs tracking-[0.2em] text-foreground/70">
              Nome completo
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Como podemos te chamar?"
              className="h-12 text-base"
              maxLength={80}
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label className="uppercase text-xs tracking-[0.2em] text-foreground/70">
                Data do evento
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-12 w-full justify-start text-left font-normal text-base",
                      !date && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "dd 'de' MMMM yyyy", { locale: ptBR }) : "Escolha a data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                    locale={ptBR}
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="uppercase text-xs tracking-[0.2em] text-foreground/70">
                Tipo de evento
              </Label>
              <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests" className="uppercase text-xs tracking-[0.2em] text-foreground/70">
              Número estimado de convidados
            </Label>
            <Input
              id="guests"
              type="number"
              inputMode="numeric"
              min={10}
              max={2000}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="Ex: 120"
              className="h-12 text-base"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-3 bg-moss text-cream py-4 uppercase tracking-[0.25em] text-xs hover:bg-terracotta transition-colors"
          >
            <MessageCircle size={16} />
            Enviar para o WhatsApp
          </button>
          <p className="text-xs text-foreground/50 text-center">
            Resposta em até 1 hora útil — sem compromisso.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
