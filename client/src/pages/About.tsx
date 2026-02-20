import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Beaker, ShieldCheck, Truck } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-20 border-b bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">About Us</h1>
          <p className="text-slate-300 max-w-2xl">
            We supply high-quality cosmetic chemicals with transparent sourcing, tested quality, and dependable delivery.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-width grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border bg-card">
            <Beaker className="h-8 w-8 text-primary mb-3" />
            <h2 className="text-xl font-semibold mb-2">Lab Quality</h2>
            <p className="text-muted-foreground">Products are selected for purity, consistency, and safety data availability.</p>
          </div>
          <div className="p-6 rounded-xl border bg-card">
            <Truck className="h-8 w-8 text-primary mb-3" />
            <h2 className="text-xl font-semibold mb-2">Reliable Supply</h2>
            <p className="text-muted-foreground">We focus on stable inventory and responsive fulfillment for businesses.</p>
          </div>
          <div className="p-6 rounded-xl border bg-card">
            <ShieldCheck className="h-8 w-8 text-primary mb-3" />
            <h2 className="text-xl font-semibold mb-2">Trusted Service</h2>
            <p className="text-muted-foreground">Our team supports product selection and order assistance for your workflow.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
