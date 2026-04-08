import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SearchResult {
    totalCount: bigint;
    currentPage: bigint;
    items: Array<Item>;
    totalPages: bigint;
}
export type Timestamp = bigint;
export interface Item {
    id: ItemId;
    title: string;
    createdAt: Timestamp;
    tags: Array<string>;
    description: string;
    category: string;
}
export type ItemId = bigint;
export interface SearchQuery {
    sortOrder: SortOrder;
    page: bigint;
    text: string;
    pageSize: bigint;
}
export enum SortOrder {
    relevance = "relevance",
    dateDesc = "dateDesc"
}
export interface backendInterface {
    getItem(id: ItemId): Promise<Item | null>;
    listCategories(): Promise<Array<string>>;
    search(searchQuery: SearchQuery): Promise<SearchResult>;
}
