import { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { UseCases } from "@/components/sections/use-cases";
import { Integrations } from "@/components/sections/integrations";
import { Accessibility } from "@/components/sections/accessibility";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Plataforma 3D Inmersiva - Crea experiencias interactivas",
  description:
    "Transforma tus imágenes en experiencias interactivas inmersivas en 2D, 3D y 360°. Crea hotspots, escenarios ramificados y analíticas avanzadas.",
  openGraph: {
    title: "Plataforma 3D Inmersiva - Crea experiencias interactivas",
    description:
      "Transforma tus imágenes en experiencias interactivas inmersivas en 2D, 3D y 360°.",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HowItWorks />
      <UseCases />
      <Integrations />
      <Accessibility />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}
