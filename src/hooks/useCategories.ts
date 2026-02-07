import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (error) throw error;
      return data;
    },
  });
}

export function useCategoriesWithCount() {
  return useQuery({
    queryKey: ["categories-with-count"],
    queryFn: async () => {
      // Get categories
      const { data: categories, error: catError } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (catError) throw catError;

      // Get product counts per category
      const { data: products, error: prodError } = await supabase
        .from("products")
        .select("category_id");

      if (prodError) throw prodError;

      // Count products per category
      const counts: Record<string, number> = {};
      products?.forEach((p) => {
        if (p.category_id) {
          counts[p.category_id] = (counts[p.category_id] || 0) + 1;
        }
      });

      return categories?.map((cat) => ({
        ...cat,
        productCount: counts[cat.id] || 0,
      }));
    },
  });
}
