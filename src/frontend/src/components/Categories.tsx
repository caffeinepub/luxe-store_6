import { motion } from "motion/react";
import type { CategoryFilter } from "../App";

interface CategoriesProps {
  onCategoryClick: (cat: CategoryFilter) => void;
}

export default function Categories({ onCategoryClick }: CategoriesProps) {
  const categories = [
    {
      name: "Clothing",
      label: "CLOTHING",
      subtitle: "Elevated Essentials",
      image: "/assets/generated/category-clothing.dim_600x400.jpg",
      filter: "Clothing" as CategoryFilter,
    },
    {
      name: "Perfumes",
      label: "PERFUMES",
      subtitle: "Signature Scents",
      image: "/assets/generated/category-perfumes.dim_600x400.jpg",
      filter: "Perfume" as CategoryFilter,
    },
  ];

  return (
    <section className="py-20 bg-background" id="categories">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-sans mb-3">
            Browse by
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Category
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => {
                onCategoryClick(cat.filter);
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative overflow-hidden group rounded-sm aspect-[4/3] cursor-pointer text-left"
              data-ocid={`categories.${cat.name.toLowerCase()}.button`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-xs tracking-[0.4em] uppercase text-gold font-sans mb-1">
                  {cat.subtitle}
                </p>
                <h3 className="font-display text-3xl font-bold text-white">
                  {cat.label}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
