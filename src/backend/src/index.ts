import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { dataset, Item } from './data';
import { SearchEngine } from './searchEngine';
import { ItemModel } from './models/Item';

const app = express();
app.use(cors());
app.use(express.json());

const searchEngine = new SearchEngine();

// MongoDB Connection
const MONGO_URI = 'mongodb://127.0.0.1:27017/autosearch';
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
    await loadEngineData();
  })
  .catch(err => {
    console.error('MongoDB connection error, falling back to memory dataset:', err.message);
    // Fallback if Mongo is off
    searchEngine.init(dataset);
  });

async function seedDatabase() {
  const count = await ItemModel.countDocuments();
  if (count === 0) {
    console.log('Seeding MongoDB with initial dataset...');
    await ItemModel.insertMany(dataset);
    console.log('Seeding complete.');
  }
}

async function loadEngineData() {
  const items = await ItemModel.find().lean();
  searchEngine.init(items as Item[]);
  console.log(`Loaded ${items.length} items into Search Engine`);
}

interface SearchQuery {
  text: string;
  sortOrder: 'relevance' | 'dateDesc';
  page: number;
  pageSize: number;
}

interface SearchResult {
  items: Item[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

app.post('/search', (req, res) => {
  const query: SearchQuery = req.body;
  const qText = query.text || '';
  
  let searchResults = searchEngine.search(qText);
  let matched = searchResults.map(res => res.item);

  if (!qText.trim()) {
    // If no query, return all from engine
    matched = searchEngine.search('').map(res => res.item);
  }

  const totalCount = matched.length;

  let sorted = [...matched];
  if (query.sortOrder === 'relevance') {
    if (qText === '') {
      sorted.sort((a, b) => b.createdAt - a.createdAt);
    } else {
      sorted = matched;
    }
  } else if (query.sortOrder === 'dateDesc') {
    sorted.sort((a, b) => b.createdAt - a.createdAt);
  }

  let clampedPageSize = query.pageSize || 10;
  if (clampedPageSize === 0) clampedPageSize = 10;
  if (clampedPageSize > 50) clampedPageSize = 50;

  let totalPages = totalCount === 0 ? 0 : Math.ceil(totalCount / clampedPageSize);
  let currentPage = query.page || 1;
  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }
  if (currentPage < 1) currentPage = 1;

  const startIdx = (currentPage - 1) * clampedPageSize;
  const endIdx = Math.min(startIdx + clampedPageSize, totalCount);

  const pageItems = startIdx >= totalCount ? [] : sorted.slice(startIdx, endIdx);

  const result: SearchResult = {
    items: pageItems,
    totalCount,
    currentPage,
    totalPages
  };

  res.json(result);
});

app.get('/categories', (req, res) => {
  const items = searchEngine.search('').map(r => r.item);
  const seen = new Set<string>();
  for (const item of items) {
    seen.add(item.category);
  }
  const arr = Array.from(seen).sort();
  res.json(arr);
});

app.get('/item/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const items = searchEngine.search('').map(r => r.item);
  const item = items.find(i => i.id === id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.get('/autocomplete', (req, res) => {
  const q = req.query.q as string;
  if (!q) {
    return res.json([]);
  }
  const suggestions = searchEngine.getAutocomplete(q);
  res.json(suggestions);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
