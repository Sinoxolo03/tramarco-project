import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Package, LogOut, Grid, Tag, Home } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { ProductFormDialog } from "@/components/admin/ProductFormDialog";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, isAdmin, signOut, loading: authLoading } = useAuth();
  const { data: products, isLoading: productsLoading, refetch } = useProducts();
  const { data: categories } = useCategories();
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Redirect if not authenticated or not admin
  if (!authLoading && (!user || !isAdmin)) {
    navigate("/admin");
    return null;
  }

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-center">
          <div className="mb-4 h-12 w-12 mx-auto rounded-xl bg-muted" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin");
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleCloseForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
    refetch();
  };

  const stats = [
    {
      icon: Package,
      label: "Total Products",
      value: products?.length || 0,
      color: "bg-primary",
    },
    {
      icon: Tag,
      label: "Categories",
      value: categories?.length || 0,
      color: "bg-accent",
    },
    {
      icon: Grid,
      label: "New Products",
      value: products?.filter((p) => p.is_new).length || 0,
      color: "bg-forest-light",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">TT</span>
              </div>
              <span className="font-semibold">Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="mr-2 h-4 w-4" />
                View Site
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 grid gap-4 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-6"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="mb-6 flex items-center justify-between">
            <h1 className="font-display text-2xl font-bold text-foreground">Products</h1>
            <Button
              onClick={() => setShowProductForm(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>

          <ProductsTable
            products={products || []}
            loading={productsLoading}
            onEdit={handleEditProduct}
            onDelete={refetch}
          />
        </motion.div>
      </div>

      {/* Product Form Dialog */}
      <ProductFormDialog
        open={showProductForm}
        onClose={handleCloseForm}
        product={editingProduct}
        categories={categories || []}
      />
    </div>
  );
}
