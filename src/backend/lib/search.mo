import Types "../types/search";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Set "mo:core/Set";

module {
  // Score an item against a query text: 10 pts per title word match, 3 pts per description match
  public func scoreItem(item : Types.Item, queryText : Text) : Nat {
    if (queryText == "") return 0;
    let lowerQuery = queryText.toLower();
    let lowerTitle = item.title.toLower();
    let lowerDesc = item.description.toLower();
    var score : Nat = 0;
    // Split query into words and score each
    let words = lowerQuery.split(#char ' ');
    for (word in words) {
      if (word != "") {
        if (lowerTitle.contains(#text word)) {
          score := score + 10;
        };
        if (lowerDesc.contains(#text word)) {
          score := score + 3;
        };
      };
    };
    score;
  };

  // Returns true if an item matches the query text in title or description
  public func matchesQuery(item : Types.Item, queryText : Text) : Bool {
    if (queryText == "") return true;
    let lowerQuery = queryText.toLower();
    let lowerTitle = item.title.toLower();
    let lowerDesc = item.description.toLower();
    let words = lowerQuery.split(#char ' ');
    for (word in words) {
      if (word != "") {
        if (lowerTitle.contains(#text word) or lowerDesc.contains(#text word)) {
          return true;
        };
      };
    };
    false;
  };

  // Search items, apply relevance scoring, sort, paginate
  public func searchItems(
    dataset : List.List<Types.Item>,
    searchQuery : Types.SearchQuery,
  ) : Types.SearchResult {
    let qText = searchQuery.text;
    // Filter matching items
    let matched = dataset.filter(func(item) { matchesQuery(item, qText) });
    let totalCount = matched.size();

    // Sort
    let sorted : List.List<Types.Item> = switch (searchQuery.sortOrder) {
      case (#relevance) {
        if (qText == "") {
          // No query — sort by date desc
          matched.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
        } else {
          matched.sort(func(a, b) {
            let sa = scoreItem(a, qText);
            let sb = scoreItem(b, qText);
            if (sb > sa) #less
            else if (sb < sa) #greater
            else Int.compare(b.createdAt, a.createdAt);
          });
        };
      };
      case (#dateDesc) {
        matched.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
      };
    };

    // Clamp pageSize
    let clampedPageSize = if (searchQuery.pageSize == 0) 10
      else if (searchQuery.pageSize > 50) 50
      else searchQuery.pageSize;

    let totalPages = if (totalCount == 0) 0
      else (totalCount + clampedPageSize - 1) / clampedPageSize;

    let currentPage = if (searchQuery.page >= totalPages and totalPages > 0) totalPages - 1
      else searchQuery.page;

    let startIdx = currentPage * clampedPageSize;
    let endIdx = Nat.min(startIdx + clampedPageSize, totalCount);

    let pageItems = if (startIdx >= totalCount) []
      else sorted.sliceToArray(startIdx.toInt(), endIdx.toInt());

    {
      items = pageItems;
      totalCount;
      currentPage;
      totalPages;
    };
  };

  // Seed the dataset with 50+ varied entries; returns updated nextId
  public func seedDataset(dataset : List.List<Types.Item>, nextId : Nat) : Nat {
    // Only seed if dataset is empty
    if (dataset.size() > 0) return nextId;

    let baseTime : Int = 1_700_000_000_000_000_000; // ~Nov 2023 in ns
    let day : Int = 86_400_000_000_000;

    let entries : [(Text, Text, Text, [Text], Int)] = [
      // Technology
      ("Artificial Intelligence Overview", "A comprehensive guide to AI concepts including machine learning, neural networks, and deep learning fundamentals.", "Technology", ["AI", "machine learning", "neural networks"], baseTime),
      ("Blockchain Explained", "Blockchain is a distributed ledger technology that powers cryptocurrencies and enables trustless decentralized applications.", "Technology", ["blockchain", "crypto", "decentralized"], baseTime + day),
      ("Quantum Computing Basics", "Quantum computers use qubits instead of bits, enabling them to solve certain problems exponentially faster than classical computers.", "Technology", ["quantum", "computing", "qubits"], baseTime + 2 * day),
      ("The Rise of Edge Computing", "Edge computing brings computation closer to data sources, reducing latency and bandwidth usage for IoT and real-time applications.", "Technology", ["edge", "IoT", "latency"], baseTime + 3 * day),
      ("WebAssembly and the Future of the Web", "WebAssembly (WASM) enables near-native performance in web browsers, opening the door to running complex applications on the web.", "Technology", ["WASM", "web", "performance"], baseTime + 4 * day),
      ("5G Networks: What to Expect", "5G technology promises dramatically faster speeds, lower latency, and support for massive numbers of connected devices.", "Technology", ["5G", "networks", "mobile"], baseTime + 5 * day),
      ("Open Source Software Movement", "Open source software allows anyone to view, modify, and distribute code, fostering innovation and community collaboration.", "Technology", ["open source", "software", "community"], baseTime + 6 * day),
      // Science
      ("CRISPR Gene Editing", "CRISPR-Cas9 is a revolutionary gene editing tool that allows scientists to precisely cut and modify DNA sequences.", "Science", ["CRISPR", "genetics", "DNA"], baseTime + 7 * day),
      ("The James Webb Space Telescope", "The JWST provides unprecedented views of the universe, capturing images of distant galaxies and exoplanet atmospheres.", "Science", ["telescope", "space", "galaxies"], baseTime + 8 * day),
      ("Climate Change and Feedback Loops", "Positive feedback loops in the climate system, such as melting permafrost releasing methane, amplify warming effects.", "Science", ["climate", "environment", "warming"], baseTime + 9 * day),
      ("Neuroscience of Memory", "Memory formation involves synaptic plasticity in the hippocampus, with long-term memories stored across distributed brain regions.", "Science", ["neuroscience", "memory", "brain"], baseTime + 10 * day),
      ("Dark Matter and Dark Energy", "Dark matter and dark energy make up approximately 95% of the universe but remain poorly understood by physicists.", "Science", ["dark matter", "cosmology", "physics"], baseTime + 11 * day),
      ("Stem Cell Research Advances", "Stem cell therapy holds promise for treating diseases like Parkinson's and spinal cord injuries by regenerating damaged tissue.", "Science", ["stem cells", "medicine", "regeneration"], baseTime + 12 * day),
      ("Vaccines and Immune Response", "Vaccines train the immune system to recognize pathogens, providing protection without causing the actual disease.", "Science", ["vaccines", "immunity", "medicine"], baseTime + 13 * day),
      // History
      ("The Fall of the Roman Empire", "The Western Roman Empire fell in 476 AD due to a combination of economic troubles, military pressure, and political instability.", "History", ["Rome", "ancient", "empire"], baseTime + 14 * day),
      ("The Industrial Revolution", "Beginning in Britain in the late 18th century, the Industrial Revolution transformed manufacturing through mechanization.", "History", ["industrial", "revolution", "Britain"], baseTime + 15 * day),
      ("World War II Overview", "World War II (1939-1945) was the deadliest conflict in history, reshaping global politics and leading to the Cold War.", "History", ["WWII", "war", "20th century"], baseTime + 16 * day),
      ("The Silk Road Trade Network", "The Silk Road was an ancient network of trade routes connecting China, Central Asia, and Europe, facilitating cultural exchange.", "History", ["Silk Road", "trade", "ancient China"], baseTime + 17 * day),
      ("The Renaissance Period", "The Renaissance was a cultural movement in 14th-17th century Europe marked by renewed interest in classical art and learning.", "History", ["Renaissance", "art", "Europe"], baseTime + 18 * day),
      ("The Age of Exploration", "European explorers in the 15th-17th centuries mapped the globe, opening new trade routes and initiating colonization.", "History", ["exploration", "navigation", "colonialism"], baseTime + 19 * day),
      ("Ancient Egyptian Civilization", "Ancient Egypt developed one of the world's earliest great civilizations along the Nile, known for pyramids and hieroglyphics.", "History", ["Egypt", "ancient", "pyramids"], baseTime + 20 * day),
      // Nature
      ("Amazon Rainforest Biodiversity", "The Amazon rainforest is home to over 10% of all species on Earth and plays a critical role in regulating global climate.", "Nature", ["Amazon", "biodiversity", "rainforest"], baseTime + 21 * day),
      ("Ocean Currents and Climate", "Ocean currents like the Gulf Stream distribute heat around the planet and significantly influence regional climates.", "Nature", ["ocean", "currents", "climate"], baseTime + 22 * day),
      ("Migration Patterns of Birds", "Many bird species migrate thousands of miles each year, navigating using magnetic fields, stars, and landmarks.", "Nature", ["birds", "migration", "animals"], baseTime + 23 * day),
      ("Coral Reef Ecosystems", "Coral reefs are among the most biodiverse ecosystems on Earth, supporting over 25% of marine species despite covering less than 1% of the ocean floor.", "Nature", ["coral", "reef", "marine"], baseTime + 24 * day),
      ("Wolves and Trophic Cascades", "The reintroduction of wolves into Yellowstone caused a trophic cascade that transformed the entire ecosystem, including river courses.", "Nature", ["wolves", "ecology", "Yellowstone"], baseTime + 25 * day),
      ("Photosynthesis Process", "Photosynthesis converts sunlight, water, and CO2 into glucose and oxygen, forming the foundation of most food chains.", "Nature", ["photosynthesis", "plants", "biology"], baseTime + 26 * day),
      // Culture
      ("The Origins of Language", "Human language is believed to have emerged 50,000-150,000 years ago, with grammar enabling complex thought and social coordination.", "Culture", ["language", "linguistics", "human evolution"], baseTime + 27 * day),
      ("World Cuisine and Food Culture", "Food is a central element of cultural identity, with culinary traditions reflecting geography, history, and values.", "Culture", ["food", "cuisine", "culture"], baseTime + 28 * day),
      ("Mythology Around the World", "Myths from cultures worldwide explain creation, natural phenomena, and human nature, often featuring gods, heroes, and monsters.", "Culture", ["mythology", "religion", "stories"], baseTime + 29 * day),
      ("Music Genres and Their Origins", "From blues and jazz to hip-hop and electronic, music genres reflect cultural movements and social contexts of their time.", "Culture", ["music", "genres", "history"], baseTime + 30 * day),
      ("Fashion Through History", "Clothing has always reflected social status, cultural identity, and technological capabilities of its era.", "Culture", ["fashion", "history", "clothing"], baseTime + 31 * day),
      ("The Role of Festivals", "Cultural festivals celebrate traditions, bring communities together, and pass down heritage to new generations.", "Culture", ["festivals", "traditions", "community"], baseTime + 32 * day),
      // Sports
      ("History of the Olympic Games", "The Olympic Games originated in ancient Greece around 776 BC and were revived as the modern Olympics in 1896.", "Sports", ["Olympics", "athletics", "history"], baseTime + 33 * day),
      ("The Science of Athletic Performance", "Elite athletes train using periodization, nutrition science, and biomechanics to optimize their physical performance.", "Sports", ["athletics", "training", "science"], baseTime + 34 * day),
      ("Football (Soccer) Global Impact", "Football is the world's most popular sport with over 4 billion fans, transcending language and cultural barriers.", "Sports", ["football", "soccer", "global"], baseTime + 35 * day),
      ("Chess: Strategy and Psychology", "Chess combines deep strategic thinking with psychological warfare, making it both a sport and an art form.", "Sports", ["chess", "strategy", "mind"], baseTime + 36 * day),
      ("Extreme Sports and Risk", "Extreme sports like free solo climbing and BASE jumping push human limits, combining athletic skill with calculated risk.", "Sports", ["extreme", "adventure", "risk"], baseTime + 37 * day),
      ("Marathon Running History", "The marathon's distance of 26.2 miles traces back to the legend of Pheidippides running from Marathon to Athens in 490 BC.", "Sports", ["marathon", "running", "history"], baseTime + 38 * day),
      // Arts
      ("Impressionism in Painting", "Impressionism emerged in 19th century France, characterized by loose brushwork and capturing light and movement.", "Arts", ["Impressionism", "painting", "France"], baseTime + 39 * day),
      ("The Art of Storytelling", "Storytelling is one of humanity's oldest traditions, used to share knowledge, build empathy, and create cultural meaning.", "Arts", ["storytelling", "narrative", "culture"], baseTime + 40 * day),
      ("Architecture Through the Ages", "From ancient temples to modernist skyscrapers, architecture reflects the technological capability and cultural values of its time.", "Arts", ["architecture", "buildings", "design"], baseTime + 41 * day),
      ("Classical Music Composers", "Composers like Bach, Mozart, and Beethoven created works that have endured for centuries and continue to influence musicians.", "Arts", ["classical music", "composers", "Bach"], baseTime + 42 * day),
      ("Modern Digital Art", "Digital art uses software and technology as a medium, blurring the lines between traditional art and computational creativity.", "Arts", ["digital art", "technology", "creativity"], baseTime + 43 * day),
      // Business
      ("Entrepreneurship Fundamentals", "Successful entrepreneurs identify market gaps, build resilient teams, and iterate quickly based on customer feedback.", "Business", ["entrepreneurship", "startup", "innovation"], baseTime + 44 * day),
      ("Supply Chain Management", "Efficient supply chains coordinate the flow of goods from raw materials to end consumers, balancing cost and resilience.", "Business", ["supply chain", "logistics", "management"], baseTime + 45 * day),
      ("The Gig Economy", "Platforms like Uber and Fiverr have created a gig economy where workers earn income through short-term tasks and flexible contracts.", "Business", ["gig economy", "work", "platform"], baseTime + 46 * day),
      ("Sustainable Business Practices", "Companies are increasingly adopting ESG (Environmental, Social, Governance) frameworks to balance profit with purpose.", "Business", ["sustainability", "ESG", "business"], baseTime + 47 * day),
      ("Digital Marketing Strategies", "Effective digital marketing combines SEO, content marketing, social media, and data analytics to reach target audiences.", "Business", ["marketing", "digital", "SEO"], baseTime + 48 * day),
      ("Remote Work Revolution", "The COVID-19 pandemic accelerated the shift to remote work, forcing companies to rethink collaboration and productivity tools.", "Business", ["remote work", "pandemic", "productivity"], baseTime + 49 * day),
      ("Venture Capital and Startups", "Venture capitalists provide funding to early-stage startups in exchange for equity, betting on high-growth potential companies.", "Business", ["venture capital", "startups", "investment"], baseTime + 50 * day),
    ];

    var id = nextId;
    for ((title, desc, category, tags, createdAt) in entries.vals()) {
      dataset.add({
        id;
        title;
        description = desc;
        category;
        tags;
        createdAt;
      });
      id := id + 1;
    };
    id;
  };
};
