import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/layout/Layout";
import { useProduct } from "@/hooks/useProducts";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id || "");

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-8">
          <div className="animate-pulse">
            <div className="mb-8 h-6 w-32 rounded bg-muted" />
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="aspect-square rounded-xl bg-muted" />
              <div className="space-y-4">
                <div className="h-4 w-20 rounded bg-muted" />
                <div className="h-8 w-3/4 rounded bg-muted" />
                <div className="h-4 w-32 rounded bg-muted" />
                <div className="h-24 w-full rounded bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="mb-4 font-display text-2xl font-bold">Product Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/catalogue">
            <Button>Browse Catalogue</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Catalogue
          </Link>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square overflow-hidden rounded-xl bg-muted">
              {product.images?.[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-secondary">
                  <span className="text-8xl text-muted-foreground/30">📦</span>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    className="h-20 w-20 overflow-hidden rounded-lg border-2 border-border hover:border-primary"
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              {product.is_new && (
                <Badge className="bg-accent text-accent-foreground">New</Badge>
              )}
              <p className="text-sm font-medium uppercase tracking-wider text-accent">
                {product.categories?.name || "Uncategorized"}
              </p>
              <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground">
                Product Code: <span className="font-medium">{product.product_code}</span>
              </p>
            </div>

            {product.description && (
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p>{product.description}</p>
              </div>
            )}

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 font-semibold text-foreground">
                Interested in this product?
              </h3>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gold-glow">
                  <Mail className="mr-2 h-4 w-4" />
                  Enquire Now
                </Button>
                <Button variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us
                </Button>
              </div>
            </div>

            <div className="rounded-lg bg-secondary p-4">
              <h4 className="mb-2 font-medium text-foreground">Wholesale Enquiries</h4>
              <p className="text-sm text-muted-foreground">
                For bulk orders and wholesale pricing, please contact our sales team. 
                We offer competitive rates for businesses across South Africa.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
