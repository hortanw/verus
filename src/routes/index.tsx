import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { AISection } from "@/components/AISection";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verus — Marketing, Automações e IA para empresas" },
      {
        name: "description",
        content:
          "Assessoria Verus: tráfego pago, automações com IA, criação de sites e marketing digital de alta performance para empresas que querem escalar.",
      },
      { property: "og:title", content: "Verus — Crescimento com inteligência artificial" },
      { property: "og:description", content: "Marketing, automações e IA para escalar empresas com previsibilidade." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <AISection />
        <Results />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
