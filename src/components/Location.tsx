import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export function Location() {
  const address = "Estrada do Sítio, km 12 - Atibaia, SP";
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="localizacao" className="relative py-20 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-2xl mb-16">
          <p className="text-terracotta text-xs uppercase tracking-[0.4em] mb-4">Encontre-nos</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl leading-none mt-2">
            Visite o
            <br />
            <em className="text-moss">sítio.</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 space-y-8"
          >
            {[
              { icon: MapPin, title: "Endereço", lines: ["Estrada do Sítio, km 12", "Atibaia, SP"] },
              { icon: Clock, title: "Visitas", lines: ["Seg–Sáb · 9h–17h", "Agendamento prévio"] },
              { icon: Phone, title: "WhatsApp", lines: ["+55 (31) 97134-5930"] },
              { icon: Mail, title: "E-mail", lines: ["contato@sitiobellavista.com.br"] },
            ].map((b) => (
              <div key={b.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-moss/40 text-moss">
                  <b.icon size={16} />
                </span>
                <div>
                  <h3 className="font-display text-sm uppercase tracking-[0.25em] text-foreground/60 mb-2">
                    {b.title}
                  </h3>
                  {b.lines.map((l) => (
                    <p key={l} className="text-foreground/90">{l}</p>
                  ))}
                </div>
              </div>
            ))}

            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-4 px-6 py-3 bg-moss text-cream text-xs uppercase tracking-[0.25em] hover:bg-terracotta transition-colors"
            >
              Abrir no Google Maps
              <ExternalLink size={14} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden border border-border"
          >
            <iframe
              title="Mapa do Sítio"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 h-full w-full"
              style={{ filter: "grayscale(0.4) sepia(0.15) contrast(0.95) saturate(0.85)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-moss/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
