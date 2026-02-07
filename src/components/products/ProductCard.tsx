import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  productCode: string;
  category: string;
  image?: string;
  isNew?: boolean;
}

export function ProductCard({ id, name, productCode, category, image, isNew }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/product/${id}`} className="group block">
        <div className="card-elevated overflow-hidden rounded-xl bg-card">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-secondary/50">
            {image ? (
              <img
                src={image}
                alt={name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-secondary">
                <span className="text-5xl text-muted-foreground/20">📦</span>
              </div>
            )}
            {isNew && (
              <Badge className="absolute right-3 top-3 bg-accent text-accent-foreground border-0 shadow-sm">
                New
              </Badge>
            )}
          </div>

          {/* Content */}
          <div className="p-5">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-accent">
              {category}
            </p>
            <h3 className="mb-2 line-clamp-2 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground">Code: {productCode}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
