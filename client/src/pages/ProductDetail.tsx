import { useProduct } from "@/hooks/use-products";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { useRoute } from "wouter";
import { useState } from "react";
import { Minus, Plus, ShieldAlert, FileText, Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = Number(params?.id);
  const { data: product, isLoading } = useProduct(id);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((state) => state.addItem);
  const { toast } = useToast();

  if (isLoading || !product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 container-width py-20 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container-width py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square bg-secondary/30 rounded-3xl overflow-hidden border border-border">
              <img 
                src={product.imageUrl || "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"} // chemistry glassware
                alt={product.name} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                 {product.isFeatured && (
                  <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">
                    BESTSELLER
                  </span>
                 )}
                 <span className="text-muted-foreground text-sm font-medium">INCI: {product.inciName || "N/A"}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-slate-900">{product.name}</h1>
              <p className="text-3xl font-bold text-primary">
                Rs. {Number(product.price).toLocaleString()}
              </p>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-6 p-6 bg-secondary/20 rounded-xl border border-border/50">
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border shadow-sm">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="hover:text-primary transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-bold w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="hover:text-primary transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button 
                onClick={handleAddToCart} 
                size="lg" 
                className="flex-1 text-lg h-12 shadow-lg shadow-primary/20"
                disabled={product.stock <= 0}
              >
                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <ShieldCheck className="h-4 w-4 text-green-600" /> Quality Verified
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Truck className="h-4 w-4 text-blue-600" /> Fast Shipping
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <div className="mt-20">
          <Tabs defaultValue="guidelines" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent gap-8">
              <TabsTrigger 
                value="guidelines" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none px-0 py-4 text-lg font-medium"
              >
                Usage Guidelines
              </TabsTrigger>
              <TabsTrigger 
                value="safety" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none px-0 py-4 text-lg font-medium"
              >
                Safety Information
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="guidelines" className="pt-8">
              <div className="prose max-w-none text-slate-600 flex gap-4 items-start">
                <FileText className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">How to use</h3>
                  <p>{product.usageGuidelines || "Consult a professional formulation chemist for usage instructions."}</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="safety" className="pt-8">
              <div className="prose max-w-none text-slate-600 flex gap-4 items-start">
                <ShieldAlert className="h-6 w-6 text-destructive shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Safety Precautions</h3>
                  <p>{product.safetyInfo || "Handle with care. Keep away from children. Use protective gear."}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// Helper icons
function ShieldCheck(props: any) { return <ShieldAlert {...props} /> } // placeholder
function Truck(props: any) { return <Info {...props} /> } // placeholder
