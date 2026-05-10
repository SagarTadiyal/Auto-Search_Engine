import { useQuery } from "@tanstack/react-query";
import type { SearchQuery, SearchResult } from "@/types/search";

export function useSearch(query: SearchQuery, enabled = true) {
  return useQuery<SearchResult>({
    queryKey: [
      "search",
      query.text,
      query.page.toString(),
      query.pageSize.toString(),
      String(query.sortOrder),
    ],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query)
      });
      if (!response.ok) throw new Error("Search failed");
      return response.json();
    },
    enabled: enabled,
    staleTime: 1000 * 30,
    placeholderData: (prev) => prev,
  });
}
