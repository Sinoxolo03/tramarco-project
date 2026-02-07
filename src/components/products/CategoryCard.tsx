import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Home, 
  Pencil, 
  Gamepad2, 
  Container, 
  Wine, 
  Sparkles,
  LucideIcon 
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  homeware: Home,
  stationery: Pencil,
  toys: Gamepad2,
  plasticware: Container,
  glassware: Wine,
  cleaning: Sparkles,
};

interface CategoryCardProps {
  name: string;
  slug: string;
  productCount?: number;
}

export function CategoryCard({ name, slug, productCount = 0 }: CategoryCardProps) {
  const Icon = categoryIcons[slug] || Container;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        to={`/catalogue?category=${slug}`}
        className="group flex flex-col items-center rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-accent/50 hover:shadow-md"
      >
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary transition-all group-hover:bg-accent/10 group-hover:scale-110">
          <Icon className="h-7 w-7 text-primary transition-colors group-hover:text-accent" />
        </div>
        <h3 className="mb-1 font-display text-base font-semibold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{productCount} products</p>
      </Link>
    </motion.div>
  );
}
