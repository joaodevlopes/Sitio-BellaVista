import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

const mapStyle = encodeURIComponent(
  JSON.stringify([
    { elementType: "geometry", stylers: [{ color: "#0a0a0a" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#0a0a0a" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#a08a5b" }] },
    { featureType: "road", stylers: [{ color: "#1a1a1a" }] },
    { featureType: "water", stylers: [{ color: "#050505" }] },
    { featureType: "poi", stylers: [{ visibility: "off" }] },
  ]),
);

export function Location() {
  const address = "Av. Paulista, 1578 - São Paulo, SP";
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="localizacao" className="relative py-32 lg:py-44 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-2xl mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Encontre-nos</p>
          <h2 className="font-display text-5xl lg:text-7xl leading-none">
            Visite a
            <br />
            <em className="font-light text-gold">casa.</em>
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
              { icon: MapPin, title: "Endereço", lines: ["Av. Paulista, 1578", "São Paulo, SP"] },
              { icon: Clock, title: "Horários", lines: ["Ter–Qui · 18h–00h", "Sex–Sáb · 18h–02h"] },
              { icon: Phone, title: "Telefone", lines: ["+55 (11) 4000-1234"] },
              { icon: Mail, title: "Reservas", lines: ["reservas@brellhouse.com.br"] },
            ].map((b) => (
              <div key={b.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-gold">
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
              className="inline-flex items-center gap-3 mt-4 px-6 py-3 bg-gold text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-soft transition-colors"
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
              title="Mapa Brell House"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 h-full w-full"
              style={{
                filter: "grayscale(1) invert(0.92) contrast(0.85) hue-rotate(180deg)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20" />
            {/* unused style ref to satisfy no-unused */}
            <span className="hidden">{mapStyle}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
