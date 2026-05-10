export interface Item {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: number;
}

const baseTime = Date.now() - 365 * 24 * 60 * 60 * 1000;
const day = 86400000;

export const dataset: Item[] = [
  // Technology
  {
    id: 0,
    title: "Artificial Intelligence Overview",
    description: "A comprehensive guide to AI concepts including machine learning, neural networks, and deep learning fundamentals.",
    category: "Technology",
    tags: ["AI", "machine learning", "neural networks"],
    createdAt: baseTime
  },
  {
    id: 1,
    title: "Blockchain Explained",
    description: "Blockchain is a distributed ledger technology that powers cryptocurrencies and enables trustless decentralized applications.",
    category: "Technology",
    tags: ["blockchain", "crypto", "decentralized"],
    createdAt: baseTime + day
  },
  {
    id: 2,
    title: "Quantum Computing Basics",
    description: "Quantum computers use qubits instead of bits, enabling them to solve certain problems exponentially faster than classical computers.",
    category: "Technology",
    tags: ["quantum", "computing", "qubits"],
    createdAt: baseTime + 2 * day
  },
  {
    id: 3,
    title: "The Rise of Edge Computing",
    description: "Edge computing brings computation closer to data sources, reducing latency and bandwidth usage for IoT and real-time applications.",
    category: "Technology",
    tags: ["edge", "IoT", "latency"],
    createdAt: baseTime + 3 * day
  },
  {
    id: 4,
    title: "WebAssembly and the Future of the Web",
    description: "WebAssembly (WASM) enables near-native performance in web browsers, opening the door to running complex applications on the web.",
    category: "Technology",
    tags: ["WASM", "web", "performance"],
    createdAt: baseTime + 4 * day
  },
  {
    id: 5,
    title: "5G Networks: What to Expect",
    description: "5G technology promises dramatically faster speeds, lower latency, and support for massive numbers of connected devices.",
    category: "Technology",
    tags: ["5G", "networks", "mobile"],
    createdAt: baseTime + 5 * day
  },
  {
    id: 6,
    title: "Open Source Software Movement",
    description: "Open source software allows anyone to view, modify, and distribute code, fostering innovation and community collaboration.",
    category: "Technology",
    tags: ["open source", "software", "community"],
    createdAt: baseTime + 6 * day
  },

  // Science
  {
    id: 7,
    title: "CRISPR Gene Editing",
    description: "CRISPR-Cas9 is a revolutionary gene editing tool that allows scientists to precisely cut and modify DNA sequences.",
    category: "Science",
    tags: ["CRISPR", "genetics", "DNA"],
    createdAt: baseTime + 7 * day
  },
  {
    id: 8,
    title: "The James Webb Space Telescope",
    description: "The JWST provides unprecedented views of the universe, capturing images of distant galaxies and exoplanet atmospheres.",
    category: "Science",
    tags: ["telescope", "space", "galaxies"],
    createdAt: baseTime + 8 * day
  },
  {
    id: 9,
    title: "Climate Change and Feedback Loops",
    description: "Positive feedback loops in the climate system, such as melting permafrost releasing methane, amplify warming effects.",
    category: "Science",
    tags: ["climate", "environment", "warming"],
    createdAt: baseTime + 9 * day
  },
  {
    id: 10,
    title: "Neuroscience of Memory",
    description: "Memory formation involves synaptic plasticity in the hippocampus, with long-term memories stored across distributed brain regions.",
    category: "Science",
    tags: ["neuroscience", "memory", "brain"],
    createdAt: baseTime + 10 * day
  },
  {
    id: 11,
    title: "Dark Matter and Dark Energy",
    description: "Dark matter and dark energy make up approximately 95% of the universe but remain poorly understood by physicists.",
    category: "Science",
    tags: ["dark matter", "cosmology", "physics"],
    createdAt: baseTime + 11 * day
  },
  {
    id: 12,
    title: "Stem Cell Research Advances",
    description: "Stem cell therapy holds promise for treating diseases like Parkinson's and spinal cord injuries by regenerating damaged tissue.",
    category: "Science",
    tags: ["stem cells", "medicine", "regeneration"],
    createdAt: baseTime + 12 * day
  },
  {
    id: 13,
    title: "Vaccines and Immune Response",
    description: "Vaccines train the immune system to recognize pathogens, providing protection without causing the actual disease.",
    category: "Science",
    tags: ["vaccines", "immunity", "medicine"],
    createdAt: baseTime + 13 * day
  },

  // History
  {
    id: 14,
    title: "The Fall of the Roman Empire",
    description: "The Western Roman Empire fell in 476 AD due to a combination of economic troubles, military pressure, and political instability.",
    category: "History",
    tags: ["Rome", "ancient", "empire"],
    createdAt: baseTime + 14 * day
  },
  {
    id: 15,
    title: "The Industrial Revolution",
    description: "Beginning in Britain in the late 18th century, the Industrial Revolution transformed manufacturing through mechanization.",
    category: "History",
    tags: ["industrial", "revolution", "Britain"],
    createdAt: baseTime + 15 * day
  },
  {
    id: 16,
    title: "World War II Overview",
    description: "World War II (1939-1945) was the deadliest conflict in history, reshaping global politics and leading to the Cold War.",
    category: "History",
    tags: ["WWII", "war", "20th century"],
    createdAt: baseTime + 16 * day
  },
  {
    id: 17,
    title: "The Silk Road Trade Network",
    description: "The Silk Road was an ancient network of trade routes connecting China, Central Asia, and Europe, facilitating cultural exchange.",
    category: "History",
    tags: ["Silk Road", "trade", "ancient China"],
    createdAt: baseTime + 17 * day
  },
  {
    id: 18,
    title: "The Renaissance Period",
    description: "The Renaissance was a cultural movement in 14th-17th century Europe marked by renewed interest in classical art and learning.",
    category: "History",
    tags: ["Renaissance", "art", "Europe"],
    createdAt: baseTime + 18 * day
  },
  {
    id: 19,
    title: "The Age of Exploration",
    description: "European explorers in the 15th-17th centuries mapped the globe, opening new trade routes and initiating colonization.",
    category: "History",
    tags: ["exploration", "navigation", "colonialism"],
    createdAt: baseTime + 19 * day
  },
  {
    id: 20,
    title: "Ancient Egyptian Civilization",
    description: "Ancient Egypt developed one of the world's earliest great civilizations along the Nile, known for pyramids and hieroglyphics.",
    category: "History",
    tags: ["Egypt", "ancient", "pyramids"],
    createdAt: baseTime + 20 * day
  },

  // Nature
  {
    id: 21,
    title: "Amazon Rainforest Biodiversity",
    description: "The Amazon rainforest is home to over 10% of all species on Earth and plays a critical role in regulating global climate.",
    category: "Nature",
    tags: ["Amazon", "biodiversity", "rainforest"],
    createdAt: baseTime + 21 * day
  },
  {
    id: 22,
    title: "Ocean Currents and Climate",
    description: "Ocean currents like the Gulf Stream distribute heat around the planet and significantly influence regional climates.",
    category: "Nature",
    tags: ["ocean", "currents", "climate"],
    createdAt: baseTime + 22 * day
  },
  {
    id: 23,
    title: "Migration Patterns of Birds",
    description: "Many bird species migrate thousands of miles each year, navigating using magnetic fields, stars, and landmarks.",
    category: "Nature",
    tags: ["birds", "migration", "animals"],
    createdAt: baseTime + 23 * day
  },
  {
    id: 24,
    title: "Coral Reef Ecosystems",
    description: "Coral reefs are among the most biodiverse ecosystems on Earth, supporting over 25% of marine species despite covering less than 1% of the ocean floor.",
    category: "Nature",
    tags: ["coral", "reef", "marine"],
    createdAt: baseTime + 24 * day
  },
  {
    id: 25,
    title: "Wolves and Trophic Cascades",
    description: "The reintroduction of wolves into Yellowstone caused a trophic cascade that transformed the entire ecosystem, including river courses.",
    category: "Nature",
    tags: ["wolves", "ecology", "Yellowstone"],
    createdAt: baseTime + 25 * day
  },
  {
    id: 26,
    title: "Photosynthesis Process",
    description: "Photosynthesis converts sunlight, water, and CO2 into glucose and oxygen, forming the foundation of most food chains.",
    category: "Nature",
    tags: ["photosynthesis", "plants", "biology"],
    createdAt: baseTime + 26 * day
  },

  // Culture
  {
    id: 27,
    title: "The Origins of Language",
    description: "Human language is believed to have emerged 50,000-150,000 years ago, with grammar enabling complex thought and social coordination.",
    category: "Culture",
    tags: ["language", "linguistics", "human evolution"],
    createdAt: baseTime + 27 * day
  },
  {
    id: 28,
    title: "World Cuisine and Food Culture",
    description: "Food is a central element of cultural identity, with culinary traditions reflecting geography, history, and values.",
    category: "Culture",
    tags: ["food", "cuisine", "culture"],
    createdAt: baseTime + 28 * day
  },
  {
    id: 29,
    title: "Mythology Around the World",
    description: "Myths from cultures worldwide explain creation, natural phenomena, and human nature, often featuring gods, heroes, and monsters.",
    category: "Culture",
    tags: ["mythology", "religion", "stories"],
    createdAt: baseTime + 29 * day
  },
  {
    id: 30,
    title: "Music Genres and Their Origins",
    description: "From blues and jazz to hip-hop and electronic, music genres reflect cultural movements and social contexts of their time.",
    category: "Culture",
    tags: ["music", "genres", "history"],
    createdAt: baseTime + 30 * day
  },
  {
    id: 31,
    title: "Fashion Through History",
    description: "Clothing has always reflected social status, cultural identity, and technological capabilities of its era.",
    category: "Culture",
    tags: ["fashion", "history", "clothing"],
    createdAt: baseTime + 31 * day
  },
  {
    id: 32,
    title: "The Role of Festivals",
    description: "Cultural festivals celebrate traditions, bring communities together, and pass down heritage to new generations.",
    category: "Culture",
    tags: ["festivals", "traditions", "community"],
    createdAt: baseTime + 32 * day
  },

  // Sports
  {
    id: 33,
    title: "History of the Olympic Games",
    description: "The Olympic Games originated in ancient Greece around 776 BC and were revived as the modern Olympics in 1896.",
    category: "Sports",
    tags: ["Olympics", "athletics", "history"],
    createdAt: baseTime + 33 * day
  },
  {
    id: 34,
    title: "The Science of Athletic Performance",
    description: "Elite athletes train using periodization, nutrition science, and biomechanics to optimize their physical performance.",
    category: "Sports",
    tags: ["athletics", "training", "science"],
    createdAt: baseTime + 34 * day
  },
  {
    id: 35,
    title: "Football (Soccer) Global Impact",
    description: "Football is the world's most popular sport with over 4 billion fans, transcending language and cultural barriers.",
    category: "Sports",
    tags: ["football", "soccer", "global"],
    createdAt: baseTime + 35 * day
  },
  {
    id: 36,
    title: "Chess: Strategy and Psychology",
    description: "Chess combines deep strategic thinking with psychological warfare, making it both a sport and an art form.",
    category: "Sports",
    tags: ["chess", "strategy", "mind"],
    createdAt: baseTime + 36 * day
  },
  {
    id: 37,
    title: "Extreme Sports and Risk",
    description: "Extreme sports like free solo climbing and BASE jumping push human limits, combining athletic skill with calculated risk.",
    category: "Sports",
    tags: ["extreme", "adventure", "risk"],
    createdAt: baseTime + 37 * day
  },
  {
    id: 38,
    title: "Marathon Running History",
    description: "The marathon's distance of 26.2 miles traces back to the legend of Pheidippides running from Marathon to Athens in 490 BC.",
    category: "Sports",
    tags: ["marathon", "running", "history"],
    createdAt: baseTime + 38 * day
  },

  // Arts
  {
    id: 39,
    title: "Impressionism in Painting",
    description: "Impressionism emerged in 19th century France, characterized by loose brushwork and capturing light and movement.",
    category: "Arts",
    tags: ["Impressionism", "painting", "France"],
    createdAt: baseTime + 39 * day
  },
  {
    id: 40,
    title: "The Art of Storytelling",
    description: "Storytelling is one of humanity's oldest traditions, used to share knowledge, build empathy, and create cultural meaning.",
    category: "Arts",
    tags: ["storytelling", "narrative", "culture"],
    createdAt: baseTime + 40 * day
  },
  {
    id: 41,
    title: "Architecture Through the Ages",
    description: "From ancient temples to modernist skyscrapers, architecture reflects the technological capability and cultural values of its time.",
    category: "Arts",
    tags: ["architecture", "buildings", "design"],
    createdAt: baseTime + 41 * day
  },
  {
    id: 42,
    title: "Classical Music Composers",
    description: "Composers like Bach, Mozart, and Beethoven created works that have endured for centuries and continue to influence musicians.",
    category: "Arts",
    tags: ["classical music", "composers", "Bach"],
    createdAt: baseTime + 42 * day
  },
  {
    id: 43,
    title: "Modern Digital Art",
    description: "Digital art uses software and technology as a medium, blurring the lines between traditional art and computational creativity.",
    category: "Arts",
    tags: ["digital art", "technology", "creativity"],
    createdAt: baseTime + 43 * day
  },

  // Business
  {
    id: 44,
    title: "Entrepreneurship Fundamentals",
    description: "Successful entrepreneurs identify market gaps, build resilient teams, and iterate quickly based on customer feedback.",
    category: "Business",
    tags: ["entrepreneurship", "startup", "innovation"],
    createdAt: baseTime + 44 * day
  },
  {
    id: 45,
    title: "Supply Chain Management",
    description: "Efficient supply chains coordinate the flow of goods from raw materials to end consumers, balancing cost and resilience.",
    category: "Business",
    tags: ["supply chain", "logistics", "management"],
    createdAt: baseTime + 45 * day
  },
  {
    id: 46,
    title: "The Gig Economy",
    description: "Platforms like Uber and Fiverr have created a gig economy where workers earn income through short-term tasks and flexible contracts.",
    category: "Business",
    tags: ["gig economy", "work", "platform"],
    createdAt: baseTime + 46 * day
  },
  {
    id: 47,
    title: "Sustainable Business Practices",
    description: "Companies are increasingly adopting ESG (Environmental, Social, Governance) frameworks to balance profit with purpose.",
    category: "Business",
    tags: ["sustainability", "ESG", "business"],
    createdAt: baseTime + 47 * day
  },
  {
    id: 48,
    title: "Digital Marketing Strategies",
    description: "Effective digital marketing combines SEO, content marketing, social media, and data analytics to reach target audiences.",
    category: "Business",
    tags: ["marketing", "digital", "SEO"],
    createdAt: baseTime + 48 * day
  },
  {
    id: 49,
    title: "Remote Work Revolution",
    description: "The COVID-19 pandemic accelerated the shift to remote work, forcing companies to rethink collaboration and productivity tools.",
    category: "Business",
    tags: ["remote work", "pandemic", "productivity"],
    createdAt: baseTime + 49 * day
  },
  {
    id: 50,
    title: "Venture Capital and Startups",
    description: "Venture capitalists provide funding to early-stage startups in exchange for equity, betting on high-growth potential companies.",
    category: "Business",
    tags: ["venture capital", "startups", "investment"],
    createdAt: baseTime + 50 * day
  }
];
