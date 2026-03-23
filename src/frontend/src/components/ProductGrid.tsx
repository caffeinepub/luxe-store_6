import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import type { CategoryFilter } from "../App";
import { useGetAllProducts } from "../hooks/useQueries";
import { ProductCategory } from "../hooks/useQueries";
import type { Product } from "../hooks/useQueries";
import ProductCard from "./ProductCard";

type ProductWithSampleImage = Product & { _sampleImageUrl?: string };

const SAMPLE_PRODUCTS: ProductWithSampleImage[] = [
  {
    id: "sp1",
    name: "Ivory Silk Blouse",
    category: ProductCategory.Clothing,
    price: 185,
    description:
      "Effortlessly elegant silk blouse in ivory. Relaxed fit with delicate mother-of-pearl buttons.",
    imageId: undefined,
    _sampleImageUrl: "/assets/generated/product-silk-blouse.dim_400x500.jpg",
  },
  {
    id: "sp2",
    name: "Amber Noir Eau de Parfum",
    category: ProductCategory.Perfume,
    price: 220,
    description:
      "A warm, enigmatic fragrance of amber, oud, and dark vanilla. Intense longevity.",
    imageId: undefined,
    _sampleImageUrl: "/assets/generated/product-amber-noir.dim_400x500.jpg",
  },
  {
    id: "sp3",
    name: "Navy Wool Blazer",
    category: ProductCategory.Clothing,
    price: 340,
    description:
      "Tailored double-breasted blazer in Italian merino wool. A timeless investment piece.",
    imageId: undefined,
    _sampleImageUrl: "/assets/generated/product-navy-blazer.dim_400x500.jpg",
  },
  {
    id: "sp4",
    name: "Rose Essence No. 12",
    category: ProductCategory.Perfume,
    price: 175,
    description:
      "Bulgarian rose at its finest — dewy, powdery, and impossibly romantic. A true floral classic.",
    imageId: undefined,
    _sampleImageUrl: "/assets/generated/product-rose-essence.dim_400x500.jpg",
  },
  {
    id: "sp5",
    name: "Cashmere Turtleneck",
    category: ProductCategory.Clothing,
    price: 265,
    description:
      "Ultra-soft Grade-A Mongolian cashmere turtleneck in warm camel. Seasons: all.",
    imageId: undefined,
    _sampleImageUrl:
      "/assets/generated/product-cashmere-turtleneck.dim_400x500.jpg",
  },
  {
    id: "sp6",
    name: "Oud Royale Extrait",
    category: ProductCategory.Perfume,
    price: 390,
    description:
      "A majestic accord of rare agarwood, saffron, and myrrh for the discerning connoisseur.",
    imageId: undefined,
    _sampleImageUrl: "/assets/generated/product-oud-royale.dim_400x500.jpg",
  },
];

interface ProductGridProps {
  categoryFilter: CategoryFilter;
  setCategoryFilter: (f: CategoryFilter) => void;
  onProductClick: (p: Product) => void;
}

export default function ProductGrid({
  categoryFilter,
  setCategoryFilter,
  onProductClick,
}: ProductGridProps) {
  const { data: backendProducts, isLoading } = useGetAllProducts();

  const rawProducts: ProductWithSampleImage[] =
    backendProducts && backendProducts.length > 0
      ? backendProducts
      : SAMPLE_PRODUCTS;

  const filtered = rawProducts.filter((p) => {
    if (categoryFilter === "All") return true;
    if (categoryFilter === "Clothing")
      return p.category === ProductCategory.Clothing;
    if (categoryFilter === "Perfume")
      return p.category === ProductCategory.Perfume;
    return true;
  });

  const filters: { label: string; value: CategoryFilter }[] = [
    { label: "ALL", value: "All" },
    { label: "CLOTHING", value: "Clothing" },
    { label: "PERFUMES", value: "Perfume" },
  ];

  return (
    <section className="py-20 bg-secondary/30" id="products">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-sans mb-3">
            Curated for you
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
            Featured Products
          </h2>

          <div
            className="flex justify-center gap-2"
            data-ocid="products.filter.tab"
          >
            {filters.map((f) => (
              <Button
                key={f.value}
                variant={categoryFilter === f.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setCategoryFilter(f.value)}
                className={`text-xs tracking-widest uppercase h-9 px-6 ${
                  categoryFilter === f.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`products.${f.value.toLowerCase()}.tab`}
              >
                {f.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {isLoading && (
          <div
            className="flex justify-center py-20"
            data-ocid="products.loading_state"
          >
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="products.empty_state"
          >
            <p className="font-sans text-sm tracking-wider uppercase">
              No products found
            </p>
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onClick={onProductClick}
                sampleImageUrl={product._sampleImageUrl}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
