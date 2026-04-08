import { createActor } from "@/backend";
import { mockSearch } from "@/lib/backend-client";
import type { SearchQuery, SearchResult } from "@/types/search";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useSearch(query: SearchQuery, enabled = true) {
  const { actor } = useActor(createActor);

  return useQuery<SearchResult>({
    queryKey: [
      "search",
      query.text,
      query.page.toString(),
      query.pageSize.toString(),
      String(query.sortOrder),
    ],
    queryFn: async () => {
      if (!actor) {
        await new Promise((r) => setTimeout(r, 150)); // simulate network
        return mockSearch(query);
      }
      return actor.search(query);
    },
    enabled: enabled,
    staleTime: 1000 * 30,
    placeholderData: (prev) => prev,
  });
}
