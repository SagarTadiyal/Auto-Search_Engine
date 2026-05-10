export interface Item {
  id: number;
  title: string;
  createdAt: number;
  tags: string[];
  description: string;
  category: string;
}

export const SortOrder = {
  relevance: "relevance" as const,
  dateDesc: "dateDesc" as const,
};

export type SortOrder = typeof SortOrder[keyof typeof SortOrder];

export interface SearchQuery {
  sortOrder: SortOrder;
  text: string;
  page: number;
  pageSize: number;
}

export interface SearchResult {
  items: Item[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export type SearchStatus = "idle" | "loading" | "success" | "empty" | "error";
