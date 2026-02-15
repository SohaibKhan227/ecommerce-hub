import { Link } from "wouter";
import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/lib/store";
import { ShoppingBag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Link href={`/products/${product.id}`}>
        <Card className="group h-full overflow-hidden border-border/50 bg-card transition-colors hover:border-primary/50 cursor-pointer">
          <div className="aspect-square overflow-hidden bg-secondary/50 relative">
            {product.isFeatured && (
              <span className="absolute top-2 left-2 z-10 bg-accent text-white text-xs font-bold px-2 py-1 rounded-sm shadow-sm">
                FEATURED
              </span>
            )}
            <img
              src={product.imageUrl || "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"} // chemistry glassware
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <CardContent className="p-4">
            <div className="mb-2">
              <p className="text-xs font-medium text-muted-foreground mb-1">{product.inciName || "Chemical Grade"}</p>
              <h3 className="font-heading font-semibold text-lg leading-tight line-clamp-2 min-h-[3rem]">
                {product.name}
              </h3>
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xl font-bold text-primary">
                Rs. {Number(product.price).toLocaleString()}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button 
              onClick={handleAddToCart} 
              className="w-full gap-2 font-medium" 
              disabled={product.stock <= 0}
              variant="outline"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
