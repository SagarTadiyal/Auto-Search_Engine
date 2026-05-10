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
  
  // Autocomplete state
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Fetch autocomplete suggestions from Trie backend
  useEffect(() => {
    if (!draft.trim()) {
      setSuggestions([]);
      return;
    }
    
    const timeout = setTimeout(() => {
      fetch(`http://localhost:3000/autocomplete?q=${encodeURIComponent(draft)}`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data);
          setShowDropdown(true);
        })
        .catch(console.error);
    }, 150); // 150ms debounce
    
    return () => clearTimeout(timeout);
  }, [draft]);

  // Hide dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!inputRef.current?.parentElement?.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const submit = useCallback((q?: string) => {
    const query = typeof q === 'string' ? q : draft;
    onSearch(query.trim());
    setShowDropdown(false);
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
        onChange={(e) => {
          setDraft(e.target.value);
          setShowDropdown(true);
        }}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        onFocus={() => setShowDropdown(true)}
        placeholder={placeholder}
        aria-label="Search"
        className="search-input pl-10 pr-10 h-12 text-sm w-full"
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

      {/* Autocomplete Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <ul className="absolute z-50 w-full bg-background border border-border mt-1 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, idx) => (
            <li 
              key={idx}
              className="px-4 py-2 text-sm hover:bg-muted cursor-pointer text-foreground"
              onClick={() => {
                setDraft(suggestion);
                submit(suggestion);
              }}
            >
              <Search className="h-3 w-3 inline-block mr-2 text-muted-foreground" />
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
