import { Button } from "@/components/ui/button";
import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  );
}

interface LayoutProps {
  children: React.ReactNode;
  variant?: "home" | "search";
}

export function Layout({ children, variant = "search" }: LayoutProps) {
  const isHome = variant === "home";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 border-b border-border bg-card shadow-sm ${isHome ? "bg-transparent border-transparent shadow-none" : ""}`}
        data-ocid="layout-header"
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            data-ocid="nav-brand"
          >
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center shadow-sm group-hover:opacity-90 transition-opacity">
              <Search className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-base tracking-tight text-foreground">
              AutoSearch
            </span>
          </a>

          {/* Nav */}
          <nav
            className="hidden sm:flex items-center gap-1"
            aria-label="Main navigation"
          >
            <a
              href="/?q=technology"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted/60 transition-colors duration-200"
              data-ocid="nav-technology"
            >
              Technology
            </a>
            <a
              href="/?q=design"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted/60 transition-colors duration-200"
              data-ocid="nav-design"
            >
              Design
            </a>
            <a
              href="/?q=science"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted/60 transition-colors duration-200"
              data-ocid="nav-science"
            >
              Science
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        className="border-t border-border bg-muted/40 py-6"
        data-ocid="layout-footer"
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-4 rounded bg-primary/20 flex items-center justify-center">
              <Search className="h-2.5 w-2.5 text-primary" />
            </div>
            <span className="font-medium text-foreground/60">
              AutoSearch Engine
            </span>
          </div>
          <p>
            &copy; {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
