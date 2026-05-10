import { Tag } from "lucide-react";

interface CategoryChipsProps {
  categories: string[];
  activeCategory: string | undefined;
  activeQuery: string;
  onSelect: (cat: string | undefined) => void;
}

export function CategoryChips({
  categories,
  activeCategory,
  activeQuery,
  onSelect,
}: CategoryChipsProps) {
  if (categories.length === 0) return null;

  return (
    <fieldset
      className="flex items-center gap-2 mb-5 flex-wrap border-0 p-0 m-0"
      data-ocid="category-filters"
    >
      <legend className="sr-only">Filter by category</legend>
      <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
        <Tag className="h-3 w-3" aria-hidden />
        Topics:
      </span>

      <button
        type="button"
        onClick={() => onSelect(undefined)}
        className={`px-2.5 py-1 rounded-full text-xs border transition-smooth ${
          !activeCategory
            ? "bg-primary text-primary-foreground border-primary"
            : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
        }`}
        aria-pressed={!activeCategory}
        data-ocid="category-all"
      >
        All
      </button>

      {categories.map((cat) => {
        const isActive = activeCategory === cat || activeQuery === cat;
        return (
          <button
          
            type="button"
            key={cat}
            onClick={() => onSelect(cat)}
            className={`px-2.5 py-1 rounded-full text-xs border transition-smooth ${
              isActive
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
            aria-pressed={isActive}
            data-ocid={`category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {cat}
          </button>
        );
      })}
    </fieldset>
  );
}
