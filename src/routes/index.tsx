import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Spaces } from "@/components/Spaces";
import { Gallery } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sítio Bellavista — Espaço para Eventos em Atibaia, SP" },
      {
        name: "description",
        content:
          "Sítio para casamentos, aniversários e eventos corporativos em Atibaia, SP. Salão, deck da piscina, cerimônia ao ar livre e suíte de apoio.",
      },
      { property: "og:title", content: "Sítio Bellavista — Espaço para Eventos em Atibaia" },
      {
        property: "og:description",
        content:
          "Celebre momentos inesquecíveis em meio à natureza. Solicite seu orçamento pelo WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Spaces />
        <Gallery />
        <Pricing />
        <Faq />
        <Contact />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster richColors position="top-center" />
    </div>
  );
}
