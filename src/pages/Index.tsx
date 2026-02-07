import { Link } from "react-router-dom";
import { ArrowRight, Package, Truck, Award, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { CategoryCard } from "@/components/products/CategoryCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useProducts } from "@/hooks/useProducts";
import { useCategoriesWithCount } from "@/hooks/useCategories";

const features = [
  {
    icon: Package,
    title: "Quality Products",
    description: "Carefully selected homeware, stationery and toys",
  },
  {
    icon: Truck,
    title: "SA Distribution",
    description: "Nationwide delivery across South Africa",
  },
  {
    icon: Award,
    title: "Trusted Since 1990",
    description: "Over 30 years of excellence in trading",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Professional wholesale customer service",
  },
];

export default function Index() {
  const { data: newProducts, isLoading: productsLoading } = useProducts({ isNew: true });
  const { data: categories, isLoading: categoriesLoading } = useCategoriesWithCount();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-24 md:py-36">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.05),transparent_50%)]" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 text-sm font-medium uppercase tracking-widest text-primary-foreground/70"
            >
              Est. 1990 • South Africa
            </motion.p>
            <h1 className="mb-6 font-display text-4xl font-semibold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Quality Homeware, Stationery & Toys
            </h1>
            <p className="mb-10 text-lg text-primary-foreground/80 md:text-xl leading-relaxed">
              Manufactured & distributed across South Africa. Your trusted wholesale partner.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/catalogue">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg px-8">
                  Browse Catalogue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg px-8">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex items-start gap-4 rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-border hover:shadow-sm"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-accent/10">
                  <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-accent" />
                </div>
                <div>
                  <h3 className="mb-1 font-medium text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-24 subtle-bg">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              Our Products
            </p>
            <h2 className="mb-4 font-display text-3xl font-semibold text-foreground md:text-4xl">
              Shop by Category
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Browse our wide range of quality wholesale products
            </p>
          </motion.div>

          {categoriesLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-40 animate-pulse rounded-xl bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {categories?.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  slug={category.slug}
                  productCount={category.productCount}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Products Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col items-center justify-between gap-6 sm:flex-row"
          >
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
                Just Arrived
              </p>
              <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                New Products
              </h2>
            </div>
            <Link to="/new-items">
              <Button variant="outline" className="group">
                View All
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>

          <ProductGrid
            products={(newProducts || []).slice(0, 6)}
            loading={productsLoading}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-primary">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary-foreground/70">
              Ready to Order?
            </p>
            <h2 className="mb-6 font-display text-3xl font-semibold text-primary-foreground md:text-4xl">
              Get in Touch with Our Team
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-primary-foreground/80 leading-relaxed">
              Contact our sales team today for wholesale pricing and bulk orders. We're here to help your business grow.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg px-8">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
