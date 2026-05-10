import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/backend-client";
import type { Item } from "@/types/search";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";

interface ResultCardProps {
  item: Item;
  index: number;
}

export function ResultCard({ item, index }: ResultCardProps) {
  const date = formatDate(item.createdAt);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: index * 0.04 }}
      className="card-interactive flex flex-col gap-2 p-5 min-h-[148px]"
      data-ocid={`result-card-${item.id}`}
    >
      <header>
        <Link to="/item/$itemId" params={{ itemId: item.id.toString() }} className="block">
          <h3 className="font-display text-sm font-semibold text-primary line-clamp-2 leading-snug hover:underline underline-offset-2 cursor-pointer">
            {item.title}
          </h3>
        </Link>
      </header>

      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 flex-1">
        {item.description}
      </p>

      <footer className="flex items-center flex-wrap gap-2 pt-1 border-t border-border/50 mt-1">
        <time
          dateTime={new Date(Number(item.createdAt)).toISOString()}
          className="text-[11px] text-muted-foreground/70 shrink-0"
        >
          {date}
        </time>
        <span className="text-[11px] text-muted-foreground/30" aria-hidden>
          •
        </span>
        <Badge
          variant="secondary"
          className="text-[10px] px-1.5 py-0 h-4 font-normal shrink-0"
        >
          {item.category}
        </Badge>
        {item.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="text-[10px] text-primary/60 bg-primary/6 px-1.5 py-0.5 rounded-sm font-mono"
          >
            #{tag}
          </span>
        ))}
      </footer>
    </motion.article>
  );
}
