import { Item } from './data';
import { Trie } from './trie';

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", "if", "in", 
  "into", "is", "it", "no", "not", "of", "on", "or", "such", "that", "the", 
  "their", "then", "there", "these", "they", "this", "to", "was", "will", "with"
]);

export class SearchEngine {
  private invertedIndex = new Map<string, Map<number, number>>();
  private idfMap = new Map<string, number>();
  private docLengths = new Map<number, number>();
  
  private totalDocuments = 0;
  private datasetMap = new Map<number, Item>();
  
  // Autocomplete Trie
  private trie = new Trie();

  constructor() {}

  public init(dataset: Item[]) {
    this.totalDocuments = dataset.length;
    this.invertedIndex.clear();
    this.idfMap.clear();
    this.docLengths.clear();
    this.datasetMap.clear();
    this.trie = new Trie(); // Reset trie

    this.buildIndex(dataset);
  }

  private tokenize(text: string): string[] {
    if (!text) return [];
    const tokens = text.toLowerCase().match(/\b[a-z0-9]+\b/g) || [];
    return tokens.filter(token => !STOP_WORDS.has(token));
  }

  private buildIndex(dataset: Item[]) {
    for (const item of dataset) {
      this.datasetMap.set(item.id, item);

      // 1. Populate Trie for Autocomplete
      // We insert the full title as a suggestion for its own prefixes
      this.trie.insert(item.title, item.title);
      
      // Also insert tags for autocomplete
      for (const tag of item.tags) {
        this.trie.insert(tag, tag);
      }
      
      // Insert individual important words from title into Trie
      const titleWords = item.title.split(' ');
      for (const word of titleWords) {
        if (word.length > 3) {
          this.trie.insert(word, item.title);
        }
      }

      // 2. Build Inverted Index
      const text = [
        item.title, 
        item.title, // Double weight for title
        item.description, 
        item.category, 
        ...item.tags
      ].join(' ');

      const tokens = this.tokenize(text);
      this.docLengths.set(item.id, tokens.length);

      const termFreqs = new Map<string, number>();
      for (const token of tokens) {
        termFreqs.set(token, (termFreqs.get(token) || 0) + 1);
      }

      for (const [token, freq] of termFreqs.entries()) {
        if (!this.invertedIndex.has(token)) {
          this.invertedIndex.set(token, new Map<number, number>());
        }
        this.invertedIndex.get(token)!.set(item.id, freq);
      }
    }

    for (const [token, docMap] of this.invertedIndex.entries()) {
      const docFrequency = docMap.size;
      const idf = Math.log10(this.totalDocuments / docFrequency);
      this.idfMap.set(token, idf);
    }
  }

  public getAutocomplete(prefix: string): string[] {
    return this.trie.getSuggestions(prefix);
  }

  public search(query: string): { item: Item, score: number }[] {
    const tokens = this.tokenize(query);
    if (tokens.length === 0) {
      return Array.from(this.datasetMap.values()).map(item => ({ item, score: 0 }));
    }

    const scores = new Map<number, number>();

    for (const token of tokens) {
      if (!this.invertedIndex.has(token)) continue;

      const idf = this.idfMap.get(token)!;
      const docMap = this.invertedIndex.get(token)!;

      for (const [itemId, tf] of docMap.entries()) {
        const normalizedTf = 1 + Math.log10(tf);
        const tfIdfScore = normalizedTf * idf;
        scores.set(itemId, (scores.get(itemId) || 0) + tfIdfScore);
      }
    }

    const results: { item: Item, score: number }[] = [];
    for (const [itemId, score] of scores.entries()) {
      results.push({ item: this.datasetMap.get(itemId)!, score });
    }

    results.sort((a, b) => b.score - a.score);
    return results;
  }
}
