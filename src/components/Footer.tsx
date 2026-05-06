import { Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a href="#home" className="font-display text-xl tracking-widest uppercase">
            Brell <span className="text-gold">House</span>
          </a>
          <p className="text-foreground/50 text-sm mt-2">
            © {new Date().getFullYear()} Brell House. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="#"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground/70 hover:text-gold hover:border-gold transition-colors"
          >
            <Instagram size={16} />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground/70 hover:text-gold hover:border-gold transition-colors"
          >
            <Facebook size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
