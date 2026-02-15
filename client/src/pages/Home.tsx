import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-products";
import { useCategories } from "@/hooks/use-categories";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight, Beaker, ShieldCheck, Truck } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { data: featuredProducts } = useProducts({ featured: true });
  const { data: categories } = useCategories();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 md:py-32">
        <div className="absolute inset-0 overflow-hidden opacity-20">
             {/* Abstract chemistry background - using geometric patterns */}
            <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-primary blur-[120px]" />
            <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-accent blur-[100px]" />
        </div>
        
        <div className="container-width relative z-10">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight"
            >
              Precision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Chemistry</span> <br />
              for Cosmetics
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-300 mb-8 leading-relaxed"
            >
              Source high-purity ingredients for your formulations. 
              Lab-tested quality, reliable supply chain, and expert support.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-4"
            >
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/25">
                  Browse Catalog
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 text-lg px-8 h-14 rounded-full">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white border-b">
        <div className="container-width grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Beaker className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading mb-2">Lab Certified</h3>
              <p className="text-muted-foreground">All our chemicals undergo rigorous testing to ensure 99.9% purity and consistency.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Truck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Nationwide delivery across Pakistan within 2-4 business days.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading mb-2">Secure Payments</h3>
              <p className="text-muted-foreground">Multiple secure payment options including JazzCash, EasyPaisa and Bank Transfer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/20">
        <div className="container-width">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Featured Products</h2>
              <p className="text-muted-foreground max-w-xl">
                Our best-selling essentials for cosmetic formulation, trusted by professionals.
              </p>
            </div>
            <Link href="/products">
              <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts?.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {!featuredProducts?.length && (
              // Loading skeletons
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-4 h-[400px] animate-pulse">
                  <div className="bg-slate-200 h-48 w-full rounded-lg mb-4" />
                  <div className="bg-slate-200 h-6 w-3/4 rounded mb-2" />
                  <div className="bg-slate-200 h-4 w-1/2 rounded mb-6" />
                  <div className="bg-slate-200 h-10 w-full rounded mt-auto" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
