# Design Brief — Search Engine Interface

## Direction
Modern, information-focused search engine UI inspired by Arc and Perplexity. Editorial aesthetic with restrained depth, clean typography hierarchy, and vibrant indigo accents. Purpose: instant discovery and content scanning with minimal visual distraction.

## Differentiation
Intentional surface treatment using card elevation (1px borders, subtle shadows on hover) rather than flat design. Search-first UX with hero input, result grid with truncated text, and pagination controls. Responsive columns that scale gracefully from mobile to desktop.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| background | 0.98 0 0 | 0.11 0 0 | Page background |
| foreground | 0.12 0 0 | 0.93 0 0 | Body text |
| primary | 0.52 0.23 262 | 0.70 0.20 262 | Buttons, links, accents |
| accent | 0.52 0.23 262 | 0.70 0.20 262 | Interactive states |
| muted | 0.93 0 0 | 0.19 0 0 | Secondary backgrounds |
| card | 0.99 0 0 | 0.14 0 0 | Result card backgrounds |
| border | 0.92 0 0 | 0.24 0 0 | Card/input borders (1px) |
| input | 0.97 0 0 | 0.17 0 0 | Search field background |
| destructive | 0.54 0.27 25 | 0.62 0.23 25 | Delete/error actions |

## Typography
- **Display**: Bricolage Grotesque (geometric, tech-forward, modern)
- **Body**: DM Sans (friendly, readable, neutral)
- **Mono**: JetBrains Mono (code snippets, metadata timestamps)
- **Scale**: H1 2.5rem / H2 1.875rem / H3 1.5rem / Body 1rem / Small 0.875rem

## Elevation & Depth
- Cards: 1px solid borders (border token), subtle white bg lift
- On hover: shadow-sm elevation + border-accent/30 opacity change
- No gradients; depth via layering and shadow only
- Dark mode: deeper backgrounds create natural card separation

## Structural Zones

| Zone | Treatment | Theme Light | Theme Dark |
|------|-----------|-------------|-----------|
| Header | Logo + nav, search input hero, bar-t border | bg-background | bg-background |
| Main content | Grid of result cards, 2-3 columns responsive | bg-background | bg-background |
| Cards | Title, description, metadata (date/source/url) | bg-card, border-border | bg-card, border-border |
| Footer | Copyright, links, muted text | bg-background/80, text-muted-foreground | bg-background/80, text-muted-foreground |

## Spacing & Rhythm
- Grid: 16px column gaps, 20px row gaps
- Padding: Header 24px, cards 16px internal
- Result items: max-width 600px per card for readability
- Mobile: 1 column, tablet: 2 columns, desktop: 3 columns

## Component Patterns
- **Search input**: `.search-input` utility — full width, focus ring on primary, smooth transitions
- **Result cards**: `.card-interactive` utility — hover shadow lift, border accent fade-in
- **Buttons**: `.button-primary` (primary token) and `.button-secondary` (muted token)
- **Pagination**: numbered buttons + prev/next controls, active button highlighted in primary

## Motion
- Fade-in (0.3s ease-out) on initial result load
- Slide-up (0.3s ease-out) on pagination transitions
- Smooth hover state transitions (0.3s cubic-bezier) on cards and buttons
- No bouncy/playful animations; motion is functional and refined

## Constraints
- No rounded corners > 8px (rounded-md default)
- Card borders: always 1px solid
- Button padding: compact 8px-16px (py-2 px-4)
- Max content width: 1200px container
- Text truncation: result descriptions limited to 2-3 lines

## Signature Detail
Clean indigo accent color (262° hue, vibrant but not neon) used sparingly on CTAs, active states, and hover borders. Creates visual anchor without overwhelming content-first layout.
