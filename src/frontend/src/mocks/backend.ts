import type { backendInterface, Item, SearchResult } from "../backend";
import { SortOrder } from "../backend";

const sampleItems: Item[] = [
  {
    id: BigInt(1),
    title: "The 7 Principles of Sustainable Urban Design",
    description:
      "Exploring density, green spaces, and efficient transport for future cities. A comprehensive guide to building sustainable urban environments.",
    category: "Urban Planning",
    tags: ["sustainability", "urban", "design", "green"],
    createdAt: BigInt(1715731200000000000),
  },
  {
    id: BigInt(2),
    title: "Smart Cities: Technology Meets Urban Living",
    description:
      "How IoT, AI and data analytics are transforming city infrastructure and improving quality of life for residents.",
    category: "Technology",
    tags: ["smart-city", "IoT", "AI", "infrastructure"],
    createdAt: BigInt(1715644800000000000),
  },
  {
    id: BigInt(3),
    title: "Green Architecture and Biophilic Design",
    description:
      "Incorporating natural elements into building design to create healthier, more productive spaces for urban dwellers.",
    category: "Architecture",
    tags: ["green", "biophilic", "architecture", "wellness"],
    createdAt: BigInt(1715558400000000000),
  },
  {
    id: BigInt(4),
    title: "Public Transit Networks of the Future",
    description:
      "Exploring innovations in mass transit, from autonomous vehicles to hyperloop systems connecting metropolitan areas.",
    category: "Transportation",
    tags: ["transit", "autonomous", "future", "mobility"],
    createdAt: BigInt(1715472000000000000),
  },
  {
    id: BigInt(5),
    title: "Urban Agriculture: Growing Food in the City",
    description:
      "Vertical farms, rooftop gardens, and community plots are reshaping how cities think about food security and local production.",
    category: "Urban Planning",
    tags: ["agriculture", "food", "urban", "sustainability"],
    createdAt: BigInt(1715385600000000000),
  },
  {
    id: BigInt(6),
    title: "Walkable Cities: Designing for Pedestrians",
    description:
      "Research shows that walkable neighborhoods improve health, reduce emissions, and create stronger community bonds.",
    category: "Urban Planning",
    tags: ["walkability", "pedestrian", "health", "community"],
    createdAt: BigInt(1715299200000000000),
  },
  {
    id: BigInt(7),
    title: "Water Management in Dense Urban Areas",
    description:
      "Innovative approaches to stormwater management, water recycling, and drought resilience in growing metropolises.",
    category: "Environment",
    tags: ["water", "management", "resilience", "environment"],
    createdAt: BigInt(1715212800000000000),
  },
  {
    id: BigInt(8),
    title: "The Economics of Urban Density",
    description:
      "How compact city planning reduces infrastructure costs, boosts productivity, and creates more equitable housing markets.",
    category: "Economics",
    tags: ["density", "economics", "housing", "planning"],
    createdAt: BigInt(1715126400000000000),
  },
  {
    id: BigInt(9),
    title: "Heritage Preservation in Modern Urban Development",
    description:
      "Balancing the need for new housing and commercial space with the cultural and historical value of existing structures.",
    category: "Architecture",
    tags: ["heritage", "preservation", "culture", "history"],
    createdAt: BigInt(1715040000000000000),
  },
];

export const mockBackend: backendInterface = {
  getItem: async (id) => {
    return sampleItems.find((item) => item.id === id) ?? null;
  },
  listCategories: async () => {
    return [
      "Urban Planning",
      "Technology",
      "Architecture",
      "Transportation",
      "Environment",
      "Economics",
    ];
  },
  search: async (query): Promise<SearchResult> => {
    const pageSize = Number(query.pageSize) || 9;
    const page = Number(query.page) || 1;
    const text = query.text.toLowerCase();

    let filtered = text
      ? sampleItems.filter(
          (item) =>
            item.title.toLowerCase().includes(text) ||
            item.description.toLowerCase().includes(text) ||
            item.category.toLowerCase().includes(text) ||
            item.tags.some((t) => t.toLowerCase().includes(text))
        )
      : sampleItems;

    if (query.sortOrder === SortOrder.dateDesc) {
      filtered = [...filtered].sort((a, b) =>
        a.createdAt > b.createdAt ? -1 : 1
      );
    }

    const totalCount = filtered.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return {
      items,
      totalCount: BigInt(totalCount),
      totalPages: BigInt(totalPages),
      currentPage: BigInt(page),
    };
  },
};
