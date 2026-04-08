import { CategoryChips } from "@/components/CategoryChips";
import { IdleState, NoResults } from "@/components/EmptyState";
import { Layout } from "@/components/Layout";
import { Pagination } from "@/components/Pagination";
import { ResultCard } from "@/components/ResultCard";
import { SearchBar } from "@/components/SearchBar";
import { SkeletonCard } from "@/components/SkeletonCard";
import { useCategories } from "@/hooks/use-categories";
import { useSearch as useSearchQuery } from "@/hooks/use-search";
import { SortOrder } from "@/types/search";
import { Clock, Loader2, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const PAGE_SIZE = 9;
const SKELETON_IDS = Array.from({ length: PAGE_SIZE }, (_, i) => `sk-${i}`);

interface UrlParams {
  q: string;
  page: number;
  sort: "relevance" | "dateDesc";
  category: string | undefined;
}

function parseUrlParams(): UrlParams {
  if (typeof window === "undefined") {
    return { q: "", page: 1, sort: "relevance", category: undefined };
  }
  const sp = new URLSearchParams(window.location.search);
  const rawSort = sp.get("sort");
  return {
    q: sp.get("q") ?? "",
    page: Number(sp.get("page") ?? "1") || 1,
    sort: rawSort === "dateDesc" ? "dateDesc" : "relevance",
    category: sp.get("category") ?? undefined,
  };
}

function useUrlSearch() {
  const [params, setParams] = useState<UrlParams>(parseUrlParams);

  useEffect(() => {
    const handler = () => setParams(parseUrlParams());
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  const navigate = useCallback((newParams: Partial<UrlParams>) => {
    const current = parseUrlParams();
    const merged = { ...current, ...newParams };
    const qs = new URLSearchParams();
    if (merged.q) qs.set("q", merged.q);
    if (merged.page && merged.page > 1) qs.set("page", String(merged.page));
    if (merged.sort && merged.sort !== "relevance") qs.set("sort", merged.sort);
    if (merged.category) qs.set("category", merged.category);
    const newUrl = `${window.location.pathname}${qs.toString() ? `?${qs.toString()}` : ""}`;
    window.history.pushState({}, "", newUrl);
    setParams(parseUrlParams());
  }, []);

  return { params, navigate };
}

function HeroSection({
  query,
  onSearch,
}: {
  query: string;
  onSearch: (q: string) => void;
}) {
  const QUICK_SEARCHES = [
    "sustainable cities",
    "AI models",
    "quantum computing",
    "architecture",
  ];

  return (
    <section
      className="bg-card border-b border-border py-8 px-4"
      data-ocid="hero-section"
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-5">
        {!query && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
              AutoSearch Engine
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Explore curated knowledge — articles, research, and insights at
              your fingertips.
            </p>
          </motion.div>
        )}

        <SearchBar value={query} onSearch={onSearch} />

        {!query && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {QUICK_SEARCHES.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => onSearch(suggestion)}
                className="px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border hover:border-primary/30 transition-smooth"
                data-ocid={`suggestion-${suggestion.replace(/\s+/g, "-")}`}
              >
                {suggestion}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default function SearchPage() {
  const { params, navigate } = useUrlSearch();
  const { q, page, sort, category } = params;

  const sortOrder: SortOrder =
    sort === "dateDesc" ? SortOrder.dateDesc : SortOrder.relevance;

  const { data: categories } = useCategories();

  const { data, isFetching, isLoading } = useSearchQuery(
    {
      text: q,
      page: BigInt(page),
      pageSize: BigInt(PAGE_SIZE),
      sortOrder,
    },
    true,
  );

  const handleSearch = useCallback(
    (newQ: string) => {
      navigate({ q: newQ || undefined, page: 1, sort });
    },
    [navigate, sort],
  );

  const handleSort = useCallback(
    (newSort: "relevance" | "dateDesc") => {
      navigate({ q: q || undefined, page: 1, sort: newSort });
    },
    [navigate, q],
  );

  const handleCategory = useCallback(
    (cat: string | undefined) => {
      navigate({ category: cat, page: 1, sort });
    },
    [navigate, sort],
  );

  const handlePage = useCallback(
    (newPage: number) => {
      navigate({ q: q || undefined, page: newPage, sort });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [navigate, q, sort],
  );

  const totalItems = Number(data?.totalCount ?? 0);
  const totalPages = Number(data?.totalPages ?? 1);
  const currentPage = Number(data?.currentPage ?? page);
  const hasResults = (data?.items?.length ?? 0) > 0;
  const showLoading = isLoading;

  // Result count range
  const rangeStart = hasResults ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const rangeEnd = hasResults
    ? Math.min(currentPage * PAGE_SIZE, totalItems)
    : 0;

  return (
    <Layout variant={q ? "search" : "home"}>
      <HeroSection query={q} onSearch={handleSearch} />

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">
        {/* Controls row */}
        {(q || hasResults || showLoading) && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            {/* Result count */}
            <div className="flex items-center gap-2 min-h-[24px]">
              {isFetching && !showLoading && (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
              )}
              {!showLoading && data && (
                <p
                  className="text-xs text-muted-foreground"
                  data-ocid="result-count"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {totalItems === 0 ? (
                    "No results found"
                  ) : totalPages > 1 ? (
                    <>
                      Showing{" "}
                      <span className="font-medium text-foreground">
                        {rangeStart}–{rangeEnd}
                      </span>{" "}
                      of{" "}
                      <span className="font-medium text-foreground">
                        {totalItems}
                      </span>{" "}
                      result{totalItems !== 1 ? "s" : ""}
                      {q ? ` for "${q}"` : ""}
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-foreground">
                        {totalItems}
                      </span>{" "}
                      result{totalItems !== 1 ? "s" : ""}
                      {q ? ` for "${q}"` : ""}
                    </>
                  )}
                </p>
              )}
            </div>

            {/* Sort controls */}
            <div
              className="flex items-center gap-2 flex-wrap"
              data-ocid="search-controls"
            >
              <fieldset className="flex items-center gap-1 bg-muted/50 rounded-md p-0.5 border border-border">
                <legend className="sr-only">Sort order</legend>
                <button
                  type="button"
                  onClick={() => handleSort("relevance")}
                  aria-pressed={sort === "relevance"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors duration-200 ${sort === "relevance" ? "bg-background shadow-sm text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
                  data-ocid="sort-relevance"
                >
                  <SlidersHorizontal className="h-3 w-3" aria-hidden />
                  Most Relevant
                </button>
                <button
                  type="button"
                  onClick={() => handleSort("dateDesc")}
                  aria-pressed={sort === "dateDesc"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors duration-200 ${sort === "dateDesc" ? "bg-background shadow-sm text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
                  data-ocid="sort-date"
                >
                  <Clock className="h-3 w-3" aria-hidden />
                  Newest First
                </button>
              </fieldset>
            </div>
          </div>
        )}

        {/* Category chips */}
        {categories && categories.length > 0 && (
          <CategoryChips
            categories={categories}
            activeCategory={category}
            activeQuery={q}
            onSelect={handleCategory}
          />
        )}

        {/* Loading skeleton grid */}
        {showLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            aria-label="Loading results"
            data-ocid="skeleton-grid"
          >
            {SKELETON_IDS.map((id) => (
              <SkeletonCard key={id} id={id} />
            ))}
          </div>
        )}

        {/* Results grid */}
        {!showLoading && hasResults && (
          <>
            <motion.div
              key={`${q}-${page}-${sort}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
              data-ocid="results-grid"
            >
              {data?.items.map((item, i) => (
                <ResultCard key={String(item.id)} item={item} index={i} />
              ))}
            </motion.div>

            <Pagination
              current={currentPage}
              total={totalPages}
              onChange={handlePage}
            />
          </>
        )}

        {/* No results state */}
        {!showLoading && !isFetching && data && !hasResults && q && (
          <NoResults query={q} onClear={() => handleSearch("")} />
        )}

        {/* Idle state — no query */}
        {!showLoading && !q && <IdleState onSearch={handleSearch} />}
      </div>
    </Layout>
  );
}
