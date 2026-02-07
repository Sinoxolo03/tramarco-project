import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface UseProductsOptions {
  category?: string;
  isNew?: boolean;
  letterRange?: "a-m" | "n-z";
  searchQuery?: string;
}

export function useProducts(options: UseProductsOptions = {}) {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select(`
          *,
          categories (
            id,
            name,
            slug
          )
        `)
        .order("name");

      // Filter by "is_new"
      if (options.isNew) {
        query = query.eq("is_new", true);
      }

      // Filter by letter range
      if (options.letterRange === "a-m") {
        query = query.or(
          "name.ilike.a%,name.ilike.b%,name.ilike.c%,name.ilike.d%,name.ilike.e%,name.ilike.f%,name.ilike.g%,name.ilike.h%,name.ilike.i%,name.ilike.j%,name.ilike.k%,name.ilike.l%,name.ilike.m%"
        );
      } else if (options.letterRange === "n-z") {
        query = query.or(
          "name.ilike.n%,name.ilike.o%,name.ilike.p%,name.ilike.q%,name.ilike.r%,name.ilike.s%,name.ilike.t%,name.ilike.u%,name.ilike.v%,name.ilike.w%,name.ilike.x%,name.ilike.y%,name.ilike.z%"
        );
      }

      // Search query
      if (options.searchQuery) {
        query = query.or(
          `name.ilike.%${options.searchQuery}%,product_code.ilike.%${options.searchQuery}%`
        );
      }

      const { data, error } = await query;

      if (error) throw error;

      // Filter by category on client side (since we need the slug from joined table)
      let filteredData = data || [];
      if (options.category && options.category !== "all") {
        filteredData = filteredData.filter(
          (p) => p.categories?.slug === options.category
        );
      }

      return filteredData;
    },
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          categories (
            id,
            name,
            slug
          )
        `)
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}
