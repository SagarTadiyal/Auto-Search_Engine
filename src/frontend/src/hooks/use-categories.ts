import { createActor } from "@/backend";
import { mockListCategories } from "@/lib/backend-client";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useCategories() {
  const { actor } = useActor(createActor);

  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) {
        return mockListCategories();
      }
      return actor.listCategories();
    },
    enabled: true,
    staleTime: 1000 * 60 * 5,
  });
}
