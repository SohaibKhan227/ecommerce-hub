import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="py-20 border-b bg-secondary/30">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Contact</h1>
          <p className="text-muted-foreground max-w-2xl">
            Reach out for product inquiries, bulk orders, or technical details for cosmetic formulations.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-width grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-xl border bg-card">
            <h2 className="text-xl font-semibold mb-3">Business Hours</h2>
            <p className="text-muted-foreground">Monday to Saturday, 9:00 AM to 7:00 PM</p>
          </div>
          <div className="p-6 rounded-xl border bg-card">
            <h2 className="text-xl font-semibold mb-3">Get In Touch</h2>
            <p className="text-muted-foreground">Email: support@example.com</p>
            <p className="text-muted-foreground">Phone: +92 300 0000000</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
