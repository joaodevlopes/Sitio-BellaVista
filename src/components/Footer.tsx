import { Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-14 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a href="#home" className="font-display text-2xl tracking-wide">
            Sítio <span className="text-moss italic">Bellavista</span>
          </a>
          <p className="text-foreground/55 text-sm mt-2">
            © {new Date().getFullYear()} Sítio Bellavista. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://wa.me/5531971345930?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20um%20evento."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground/70 hover:text-moss hover:border-moss transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground/70 hover:text-moss hover:border-moss transition-colors"
          >
            <Instagram size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
