import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store";
import { Link, useLocation } from "wouter";
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft } from "lucide-react";

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCart();
  const [, setLocation] = useLocation();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 container-width flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-secondary/50 p-6 rounded-full mb-6">
            <Trash2 className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2 font-heading">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">Looks like you haven't added any chemicals yet.</p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container-width py-12">
        <h1 className="text-3xl font-bold font-heading mb-8">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 rounded-xl border bg-card items-center">
                <div className="h-24 w-24 bg-secondary/30 rounded-lg overflow-hidden shrink-0">
                  <img src={item.imageUrl || ""} alt={item.name} className="h-full w-full object-cover" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Rs. {Number(item.price).toLocaleString()} / unit</p>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    className="p-1 hover:bg-secondary rounded"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-bold w-8 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:bg-secondary rounded"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="text-right min-w-[100px]">
                  <p className="font-bold text-lg">Rs. {(Number(item.price) * item.quantity).toLocaleString()}</p>
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-96 shrink-0">
            <div className="bg-card border rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold mb-6 font-heading">Order Summary</h3>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">Rs. {total().toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
                <div className="border-t pt-4 mt-4 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">Rs. {total().toLocaleString()}</span>
                </div>
              </div>

              <Button 
                className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20" 
                onClick={() => setLocation("/checkout")}
              >
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              <div className="mt-4 text-center">
                <Link href="/products" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center">
                  <ArrowLeft className="mr-1 h-3 w-3" /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
