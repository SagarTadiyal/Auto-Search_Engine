class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord: boolean = false;
  // Cache popular completions passing through this node for instant lookup
  completions: Set<string> = new Set();
}

export class Trie {
  private root: TrieNode = new TrieNode();

  /**
   * Insert a string into the Trie.
   * @param word The normalized string to traverse (e.g., lowercase prefix).
   * @param fullCompletion The actual string to return as a suggestion.
   */
  insert(word: string, fullCompletion: string) {
    if (!word) return;
    const lowerWord = word.toLowerCase();
    let current = this.root;
    
    for (let i = 0; i < lowerWord.length; i++) {
      const char = lowerWord[i];
      if (!current.children.has(char)) {
        current.children.set(char, new TrieNode());
      }
      current = current.children.get(char)!;
      // Cache up to 10 completions per node to avoid deep DFS traversals during search
      if (current.completions.size < 10) {
        current.completions.add(fullCompletion);
      }
    }
    current.isEndOfWord = true;
  }

  /**
   * Get autocomplete suggestions for a given prefix.
   */
  getSuggestions(prefix: string): string[] {
    if (!prefix) return [];
    const lowerPrefix = prefix.toLowerCase();
    let current = this.root;
    
    for (let i = 0; i < lowerPrefix.length; i++) {
      const char = lowerPrefix[i];
      if (!current.children.has(char)) {
        return []; // No matches for this prefix
      }
      current = current.children.get(char)!;
    }
    
    return Array.from(current.completions);
  }
}
