import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Spaces } from "@/components/Spaces";
import { Gallery } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brell House — Gastronomia, Drinks e Eventos em São Paulo" },
      {
        name: "description",
        content:
          "Brell House: espaço para eventos em São Paulo. Restaurante, bar e salões privativos para casamentos, jantares e celebrações inesquecíveis.",
      },
      { property: "og:title", content: "Brell House — Espaço para Eventos em São Paulo" },
      {
        property: "og:description",
        content:
          "Restaurante, bar e salões privativos no coração de São Paulo. Reserve sua experiência.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Spaces />
        <Gallery />
        <Pricing />
        <Faq />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
