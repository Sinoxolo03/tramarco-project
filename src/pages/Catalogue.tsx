import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";

export default function Catalogue() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLetter, setSelectedLetter] = useState("");

  const { data: products, isLoading } = useProducts({
    category: selectedCategory,
    searchQuery,
  });
  const { data: categories } = useCategories();

  // Filter by letter on client side
  const filteredProducts = selectedLetter
    ? products?.filter((p) =>
        p.name.toUpperCase().startsWith(selectedLetter)
      )
    : products;

  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-12 md:py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="mb-4 font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              Full Catalogue
            </h1>
            <p className="text-primary-foreground/80">
              Browse our complete range of products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 md:py-12">
        <div className="container">
          <div className="mb-8">
            <ProductFilters
              categories={categories || []}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedLetter={selectedLetter}
              onLetterChange={setSelectedLetter}
              showAlphabetFilter
            />
          </div>

          <div className="mb-4 text-sm text-muted-foreground">
            {filteredProducts?.length || 0} products found
          </div>

          <ProductGrid products={filteredProducts || []} loading={isLoading} />
        </div>
      </section>
    </Layout>
  );
}
