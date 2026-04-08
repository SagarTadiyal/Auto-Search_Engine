import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface NoResultsProps {
  query: string;
  onClear: () => void;
}

export function NoResults({ query, onClear }: NoResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 gap-4 text-center"
      data-ocid="empty-state-no-results"
    >
      <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center">
        <Search className="h-7 w-7 text-muted-foreground" />
      </div>
      <div>
        <h2 className="font-display font-semibold text-foreground">
          No results for &ldquo;{query}&rdquo;
        </h2>
        <p className="mt-1 text-sm text-muted-foreground max-w-sm">
          Try different keywords, check for typos, or browse by topic above.
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={onClear}
        data-ocid="empty-state-cta"
      >
        Browse all content
      </Button>
    </motion.div>
  );
}

const SUGGESTED_TOPICS = [
  "Sustainable Cities",
  "Quantum Computing",
  "Architecture",
  "Open Source AI",
  "Fermentation Science",
  "Dark Matter",
];

interface IdleStateProps {
  onSearch: (q: string) => void;
}

export function IdleState({ onSearch }: IdleStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="flex flex-col items-center gap-6 py-12"
      data-ocid="empty-state-idle"
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Sparkles className="h-4 w-4" />
        <span className="text-sm font-medium">Suggested topics to explore</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl">
        {SUGGESTED_TOPICS.map((topic, i) => (
          <motion.button
            key={topic}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            onClick={() => onSearch(topic)}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-border bg-card text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/4 transition-smooth text-center"
            data-ocid={`idle-topic-${topic.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {topic}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
