import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import type { Product } from "./hooks/useQueries";

export type CategoryFilter = "All" | "Clothing" | "Perfume";

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAdminClick={() => setAdminOpen(true)} />
      <main className="flex-1">
        <Hero />
        <Categories onCategoryClick={(cat) => setCategoryFilter(cat)} />
        <ProductGrid
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          onProductClick={setSelectedProduct}
        />
      </main>
      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}

      <Toaster position="top-right" />
    </div>
  );
}
