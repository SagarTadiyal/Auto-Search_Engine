import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

type PageEntry =
  | { type: "page"; value: number }
  | { type: "ellipsis"; key: string };

function buildPages(current: number, total: number): PageEntry[] {
  const entries: PageEntry[] = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      entries.push({ type: "page", value: i });
    }
  } else {
    entries.push({ type: "page", value: 1 });
    if (current > 3) entries.push({ type: "ellipsis", key: "ellipsis-start" });
    for (
      let i = Math.max(2, current - 1);
      i <= Math.min(total - 1, current + 1);
      i++
    ) {
      entries.push({ type: "page", value: i });
    }
    if (current < total - 2)
      entries.push({ type: "ellipsis", key: "ellipsis-end" });
    entries.push({ type: "page", value: total });
  }
  return entries;
}

export function Pagination({ current, total, onChange }: PaginationProps) {
  if (total <= 1) return null;

  const pages = buildPages(current, total);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-1 mt-8 flex-wrap"
      data-ocid="pagination"
    >
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        aria-label="Previous page"
        data-ocid="pagination-prev"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {pages.map((entry) => {
        if (entry.type === "ellipsis") {
          return (
            <span
              key={entry.key}
              className="px-1 text-muted-foreground text-sm select-none"
              aria-hidden
            >
              …
            </span>
          );
        }
        const p = entry.value;
        return (
          <Button
            key={p}
            variant={p === current ? "default" : "ghost"}
            size="icon"
            className="h-8 w-8 text-xs"
            onClick={() => onChange(p)}
            aria-current={p === current ? "page" : undefined}
            aria-label={`Page ${p}`}
            data-ocid={`pagination-page-${p}`}
          >
            {p}
          </Button>
        );
      })}

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
        aria-label="Next page"
        data-ocid="pagination-next"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  );
}
