import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ExternalBlob } from "../backend";
import type { Product } from "../hooks/useQueries";

const PLACEHOLDER_IMAGES: Record<string, string> = {
  Clothing: "/assets/generated/category-clothing.dim_600x400.jpg",
  Perfume: "/assets/generated/category-perfumes.dim_600x400.jpg",
};

type ProductWithSampleImage = Product & { _sampleImageUrl?: string };

interface ProductModalProps {
  product: ProductWithSampleImage;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(
    product._sampleImageUrl || null,
  );

  useEffect(() => {
    if (product._sampleImageUrl) {
      setImageUrl(product._sampleImageUrl);
      return;
    }
    if (!product.imageId) return;
    if (product.imageId instanceof ExternalBlob) {
      setImageUrl(product.imageId.getDirectURL());
    }
  }, [product.imageId, product._sampleImageUrl]);

  const displayImage = imageUrl || PLACEHOLDER_IMAGES[product.category];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        onClick={onClose}
        data-ocid="product.modal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-sm shadow-2xl max-w-3xl w-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/5] md:aspect-auto relative bg-muted">
              <img
                src={displayImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge
                  className="text-[10px] tracking-wider uppercase font-sans"
                  variant={
                    product.category === "Clothing" ? "default" : "secondary"
                  }
                >
                  {product.category}
                </Badge>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div />
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-ocid="product.close_button"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <h2 className="font-display text-2xl md:text-3xl font-bold text-card-foreground mb-3">
                  {product.name}
                </h2>

                <p className="font-display text-3xl font-bold text-primary mb-6">
                  ${product.price.toFixed(2)}
                </p>

                <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-8">
                  {product.description}
                </p>
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs tracking-[0.2em] uppercase py-6 h-auto font-sans font-medium"
                data-ocid="product.add_to_cart_button"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
