import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import ServiceGuarantee from "@/components/ServiceGuarantee";
import ClientLogos from "@/components/ClientLogos";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductGrid />
      <ServiceGuarantee />
      <ClientLogos />
      <CTASection />
    </main>
  );
}
