import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ExternalBlob } from "../backend";
import type { Product } from "../hooks/useQueries";

const PLACEHOLDER_IMAGES: Record<string, string> = {
  Clothing: "/assets/generated/category-clothing.dim_600x400.jpg",
  Perfume: "/assets/generated/category-perfumes.dim_600x400.jpg",
};

interface ProductCardProps {
  product: Product;
  index: number;
  onClick: (product: Product) => void;
  sampleImageUrl?: string;
}

export default function ProductCard({
  product,
  index,
  onClick,
  sampleImageUrl,
}: ProductCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(
    sampleImageUrl || null,
  );

  useEffect(() => {
    if (sampleImageUrl) {
      setImageUrl(sampleImageUrl);
      return;
    }
    if (!product.imageId) return;
    if (product.imageId instanceof ExternalBlob) {
      setImageUrl(product.imageId.getDirectURL());
    }
  }, [product.imageId, sampleImageUrl]);

  const fallback =
    PLACEHOLDER_IMAGES[product.category] ?? PLACEHOLDER_IMAGES.Clothing;
  const displayImage = imageUrl || fallback;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group bg-card rounded-sm overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 cursor-pointer"
      onClick={() => onClick(product)}
      data-ocid={`products.item.${index + 1}`}
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-muted">
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge
            className="text-[10px] tracking-wider uppercase font-sans"
            variant={product.category === "Clothing" ? "default" : "secondary"}
          >
            {product.category}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-base font-semibold text-card-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 font-sans mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-[10px] tracking-widest uppercase px-4 h-8"
            onClick={(e) => {
              e.stopPropagation();
            }}
            data-ocid={`products.add_button.${index + 1}`}
          >
            <ShoppingBag className="h-3 w-3 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
