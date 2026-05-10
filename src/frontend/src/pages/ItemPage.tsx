import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/backend-client";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Calendar, Tag, Folder } from "lucide-react";
import type { Item } from "@/types/search";

export default function ItemPage() {
  const { itemId } = useParams({ from: '/item/$itemId' });

  const { data: item, isLoading, isError } = useQuery<Item>({
    queryKey: ["item", itemId],
    queryFn: async () => {
      const res = await fetch(`http://localhost:3000/item/${itemId}`);
      if (!res.ok) throw new Error("Failed to fetch item");
      return res.json();
    },
  });

  return (
    <Layout variant="home">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError || !item ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-foreground mb-2">Item not found</h2>
            <p className="text-muted-foreground">The item you are looking for does not exist.</p>
          </div>
        ) : (
          <article className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="secondary" className="text-xs px-2.5 py-0.5">
                <Folder className="h-3 w-3 mr-1.5 inline-block" />
                {item.category}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center px-2">
                <Calendar className="h-3 w-3 mr-1.5" />
                {formatDate(item.createdAt)}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-6 leading-tight">
              {item.title}
            </h1>

            <div className="prose prose-sm sm:prose-base prose-invert max-w-none text-muted-foreground mb-10">
              <p className="leading-relaxed text-lg">{item.description}</p>
            </div>

            <div className="pt-6 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
                <Tag className="h-4 w-4 mr-2 text-primary" />
                Related Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-primary/80 bg-primary/10 px-2.5 py-1 rounded-md font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        )}
      </div>
    </Layout>
  );
}
