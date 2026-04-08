import { Search, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface SearchBarProps {
  value: string;
  onSearch: (q: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onSearch,
  placeholder = "Search articles, topics, or keywords…",
}: SearchBarProps) {
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = useCallback(() => {
    onSearch(draft.trim());
  }, [draft, onSearch]);

  const clear = useCallback(() => {
    setDraft("");
    onSearch("");
    inputRef.current?.focus();
  }, [onSearch]);

  return (
    <div className="relative w-full group">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
        <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors duration-200" />
      </span>
      <input
        ref={inputRef}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder={placeholder}
        aria-label="Search"
        className="search-input pl-10 pr-10 h-12 text-sm"
        data-ocid="search-input"
      />
      {draft && (
        <button
          type="button"
          onClick={clear}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          aria-label="Clear search"
          data-ocid="search-clear"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
