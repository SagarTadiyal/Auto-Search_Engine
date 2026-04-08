// Re-export backend types so the rest of the app uses a single source of truth
export type { Item, SearchQuery, SearchResult } from "../backend";
export { SortOrder } from "../backend";

export type SearchStatus = "idle" | "loading" | "success" | "empty" | "error";
