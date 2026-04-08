import { SortOrder } from "@/types/search";
import type { Item, SearchQuery, SearchResult } from "@/types/search";

/**
 * Mock data for development / demo — replaced by real actor calls once
 * the backend Motoko canister is wired up via `pnpm bindgen`.
 */
const MOCK_ITEMS: Item[] = [
  {
    id: BigInt(1),
    title: "The 7 Principles of Sustainable Urban Design",
    description:
      "Exploring density, green spaces, and efficient transport for future cities. A deep dive into how urban planners balance growth with environmental responsibility.",
    category: "Urban Planning",
    tags: ["sustainability", "urban", "design", "cities"],
    createdAt: BigInt(1715731200000),
  },
  {
    id: BigInt(2),
    title: "Biomimicry in Architecture: Nature as Blueprint",
    description:
      "How leading architects draw inspiration from biological systems — from termite-mound ventilation to lotus-leaf self-cleaning facades.",
    category: "Architecture",
    tags: ["biomimicry", "architecture", "innovation"],
    createdAt: BigInt(1715644800000),
  },
  {
    id: BigInt(3),
    title: "Decentralized Identity on the Internet Computer",
    description:
      "Internet Identity enables passwordless, biometric authentication without exposing user data to third-party servers.",
    category: "Technology",
    tags: ["identity", "ICP", "web3", "decentralized"],
    createdAt: BigInt(1715558400000),
  },
  {
    id: BigInt(4),
    title: "The Psychology of Color in Product Design",
    description:
      "How hue, saturation, and lightness influence user trust, urgency, and delight across digital interfaces.",
    category: "Design",
    tags: ["color", "psychology", "UX", "product-design"],
    createdAt: BigInt(1715472000000),
  },
  {
    id: BigInt(5),
    title: "Quantum Computing: A Practical Timeline",
    description:
      "Industry analysts map the road from NISQ devices to fault-tolerant quantum computers and what it means for cryptography and drug discovery.",
    category: "Technology",
    tags: ["quantum", "computing", "future", "cryptography"],
    createdAt: BigInt(1715385600000),
  },
  {
    id: BigInt(6),
    title: "Regenerative Agriculture: Restoring Soil Health at Scale",
    description:
      "Farmers across three continents share how cover crops, no-till practices, and composting have reversed decades of soil degradation.",
    category: "Environment",
    tags: ["agriculture", "soil", "climate", "sustainability"],
    createdAt: BigInt(1715299200000),
  },
  {
    id: BigInt(7),
    title: "The Rise of Ambient Computing",
    description:
      "Smart speakers were just the beginning. A look at how computing disappears into the environment and what that means for privacy.",
    category: "Technology",
    tags: ["ambient", "IoT", "computing", "privacy"],
    createdAt: BigInt(1715212800000),
  },
  {
    id: BigInt(8),
    title: "Vertical Forests: Urban Biodiversity in the Sky",
    description:
      "Milan's Bosco Verticale proved that housing trees on balconies is viable. Now the model is spreading to Singapore, Nanjing, and Lausanne.",
    category: "Architecture",
    tags: ["vertical-garden", "biodiversity", "architecture", "cities"],
    createdAt: BigInt(1715126400000),
  },
  {
    id: BigInt(9),
    title: "Open Source AI Models: State of the Ecosystem",
    description:
      "From Llama to Mistral, the open-source LLM landscape has exploded. We compare capabilities, licensing, and deployment considerations.",
    category: "Technology",
    tags: ["AI", "LLM", "open-source", "machine-learning"],
    createdAt: BigInt(1715040000000),
  },
  {
    id: BigInt(10),
    title: "15-Minute Cities: Walkability and Urban Equity",
    description:
      "Paris and Melbourne are redesigning their neighbourhoods around the idea that every resident deserves essential services within a 15-minute walk or bike ride.",
    category: "Urban Planning",
    tags: ["walkability", "urban", "equity", "city-planning"],
    createdAt: BigInt(1714953600000),
  },
  {
    id: BigInt(11),
    title: "Fermentation Renaissance: Science Behind Ancient Preservation",
    description:
      "Microbiologists and chefs are collaborating to understand the complex microbial ecosystems in kimchi, kefir, and sourdough.",
    category: "Science",
    tags: ["fermentation", "food", "microbiology", "culture"],
    createdAt: BigInt(1714867200000),
  },
  {
    id: BigInt(12),
    title: "Dark Matter Detection: New Experiments Narrow the Search",
    description:
      "The LUX-ZEPLIN and XENONnT collaborations report their latest exclusion limits, reshaping theoretical models of dark matter candidates.",
    category: "Science",
    tags: ["dark-matter", "physics", "cosmology", "experiment"],
    createdAt: BigInt(1714780800000),
  },
];

function scoreItem(item: Item, text: string): number {
  const q = text.toLowerCase();
  const titleMatch = item.title.toLowerCase().includes(q) ? 3 : 0;
  const descMatch = item.description.toLowerCase().includes(q) ? 2 : 0;
  const tagMatch = item.tags.some((t) => t.toLowerCase().includes(q)) ? 1 : 0;
  const catMatch = item.category.toLowerCase().includes(q) ? 1 : 0;
  return titleMatch + descMatch + tagMatch + catMatch;
}

export function mockSearch(query: SearchQuery): SearchResult {
  const { text, page, pageSize, sortOrder } = query;
  const pageNum = Number(page);
  const size = Number(pageSize);

  let filtered =
    text.trim() === ""
      ? MOCK_ITEMS
      : MOCK_ITEMS.filter((item) => scoreItem(item, text) > 0);

  if (sortOrder === SortOrder.relevance) {
    filtered = [...filtered].sort(
      (a, b) => scoreItem(b, text) - scoreItem(a, text),
    );
  } else {
    filtered = [...filtered].sort((a, b) => Number(b.createdAt - a.createdAt));
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const clampedPage = Math.min(Math.max(1, pageNum), totalPages);
  const start = (clampedPage - 1) * size;
  const items = filtered.slice(start, start + size);

  return {
    items,
    totalCount: BigInt(total),
    currentPage: BigInt(clampedPage),
    totalPages: BigInt(totalPages),
  };
}

export function mockListCategories(): string[] {
  return Array.from(new Set(MOCK_ITEMS.map((i) => i.category))).sort();
}

export function mockGetItem(id: bigint): Item | undefined {
  return MOCK_ITEMS.find((i) => i.id === id);
}

export function formatDate(createdAt: bigint): string {
  const ms = Number(createdAt);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(ms));
}
