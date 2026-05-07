import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { id: "home", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "espacos", label: "Espaços" },
  { id: "galeria", label: "Galeria" },
  { id: "precos", label: "Pacotes" },
  { id: "faq", label: "FAQ" },
  { id: "localizacao", label: "Localização" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border"
          : "bg-gradient-to-b from-background/80 via-background/40 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <a href="#home" className="font-display text-2xl tracking-wide drop-shadow-sm">
          Sítio <span className="text-moss italic">Bellavista</span>
        </a>
        <ul className="hidden lg:flex items-center gap-9 text-[12px] uppercase tracking-[0.2em] font-body font-medium">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative text-foreground hover:text-moss transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-moss after:transition-all hover:after:w-full drop-shadow-sm"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://wa.me/5531971345930?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center px-5 py-2.5 bg-moss text-cream text-xs uppercase tracking-[0.2em] hover:bg-terracotta transition-all"
        >
          Pedir Orçamento
        </a>
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-foreground"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <ul className="flex flex-col px-6 py-6 gap-4 text-sm uppercase tracking-[0.18em]">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-foreground/80 hover:text-moss"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://wa.me/5531971345930?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block mt-2 text-center bg-moss text-cream py-3 uppercase tracking-[0.2em] text-xs"
              >
                Pedir Orçamento
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
