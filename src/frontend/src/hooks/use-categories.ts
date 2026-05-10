import { useQuery } from "@tanstack/react-query";

export function useCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/categories");
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json();
    },
    enabled: true,
    staleTime: 1000 * 60 * 5,
  });
}
