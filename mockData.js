// Expanded Mock Database for BookVerse Online Bookstore Management System

export const INITIAL_BOOKS = [
  // Fiction/Classic (Hindi)
  {
    id: "b1",
    title: "Godaan (गोदान)",
    author: "Munshi Premchand",
    price: 299,
    discountPrice: 250,
    category: "Fiction",
    language: "Hindi",
    description: "Godaan (The Gift of a Cow) is a masterpiece of Hindi literature by Munshi Premchand. It revolves around the socio-economic conflict and hardships of the Indian peasantry through the character of Hori.",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
    stock: 18,
    rating: 4.9,
    reviewsCount: 45,
    isFeatured: true,
    isNewArrival: false,
    badge: "BESTSELLER"
  },
  {
    id: "b2",
    title: "Gaban (गबन)",
    author: "Munshi Premchand",
    price: 260,
    discountPrice: 220,
    category: "Fiction",
    language: "Hindi",
    description: "Gaban tells the story of Ramanath, a charming but weak-willed young man who falls into debt trying to fulfill his wife Jalpa's obsession with jewelry.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    stock: 14,
    rating: 4.8,
    reviewsCount: 32,
    isFeatured: true,
    isNewArrival: false,
    badge: "POPULAR"
  },
  {
    id: "b3",
    title: "Nirmala (निर्मला)",
    author: "Munshi Premchand",
    price: 240,
    discountPrice: 200,
    category: "Fiction",
    language: "Hindi",
    description: "Nirmala addresses the social evils of dowry and mismatched marriages in early 20th-century India through the tragic story of young Nirmala.",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
    stock: 16,
    rating: 4.75,
    reviewsCount: 20,
    isFeatured: false,
    isNewArrival: true,
    badge: "CLASSIC"
  },
  {
    id: "b4",
    title: "Sevasadan (सेवासदन)",
    author: "Munshi Premchand",
    price: 230,
    discountPrice: null,
    category: "Fiction",
    language: "Hindi",
    description: "Sevasadan portrays the life of Suman, an unhappy housewife who turns into a courtesan and later transforms her life through social work.",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
    stock: 12,
    rating: 4.7,
    reviewsCount: 15,
    isFeatured: false,
    isNewArrival: true,
    badge: "NEW"
  },
  {
    id: "b5",
    title: "Karmabhoomi (कर्मभूमि)",
    author: "Munshi Premchand",
    price: 240,
    discountPrice: null,
    category: "Fiction",
    language: "Hindi",
    description: "Set in 1930s Uttar Pradesh, Karmabhoomi explores socio-political movements, peasant struggles, and untouchability in colonial India.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
    stock: 10,
    rating: 4.82,
    reviewsCount: 22,
    isFeatured: false,
    isNewArrival: false,
    badge: "CLASSIC"
  },
  {
    id: "b6",
    title: "Kafan (कफ़न)",
    author: "Munshi Premchand",
    price: 190,
    discountPrice: null,
    category: "Fiction",
    language: "Hindi",
    description: "A poignant collection of Premchand's famous short stories capturing the grim realities of rural poverty, human flaw, and social apathy.",
    cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80",
    stock: 25,
    rating: 4.89,
    reviewsCount: 50,
    isFeatured: false,
    isNewArrival: true,
    badge: "BESTSELLER"
  },

  // Poetry
  {
    id: "b7",
    title: "Madhushala (मधुशाला)",
    author: "Harivansh Rai Bachchan",
    price: 220,
    discountPrice: 180,
    category: "Poetry",
    language: "Hindi",
    description: "Madhushala (The Tavern) is a celebrated book of quatrains using wine and tavern as metaphors for human destiny and life's complexities.",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
    stock: 25,
    rating: 4.95,
    reviewsCount: 60,
    isFeatured: true,
    isNewArrival: false,
    badge: "BESTSELLER"
  },
  {
    id: "b8",
    title: "Kamayani (कामायनी)",
    author: "Jaishankar Prasad",
    price: 220,
    discountPrice: null,
    category: "Poetry",
    language: "Hindi",
    description: "Kamayani is an epic Hindi poem considered one of the greatest literary works of modern Chhayavadi Hindi literature.",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
    stock: 15,
    rating: 4.88,
    reviewsCount: 28,
    isFeatured: false,
    isNewArrival: true,
    badge: "EPIC"
  },
  {
    id: "b9",
    title: "Gitanjali (गीतांजलि)",
    author: "Rabindranath Tagore",
    price: 250,
    discountPrice: 210,
    category: "Poetry",
    language: "Hindi",
    description: "Nobel Prize-winning collection of spiritual and devotional song offerings translated into lyrical Hindi prose.",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    stock: 20,
    rating: 4.91,
    reviewsCount: 42,
    isFeatured: true,
    isNewArrival: false,
    badge: "NOBEL WINNER"
  },

  // Self-Help / Business
  {
    id: "b10",
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    price: 499,
    discountPrice: 399,
    category: "Self-Help",
    language: "English",
    description: "The Japanese secret to a long and happy life. Discovering your ikigai—or reason for being—brings purpose, joy, and longevity.",
    cover: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80",
    stock: 30,
    rating: 4.92,
    reviewsCount: 85,
    isFeatured: true,
    isNewArrival: false,
    badge: "BESTSELLER"
  },
  {
    id: "b11",
    title: "Atomic Habits",
    author: "James Clear",
    price: 699,
    discountPrice: 499,
    category: "Self-Help",
    language: "English",
    description: "A guide to building good habits and breaking bad ones. Practical strategies to form tiny habits that compound into extraordinary results.",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
    stock: 40,
    rating: 4.95,
    reviewsCount: 110,
    isFeatured: true,
    isNewArrival: false,
    badge: "#1 BESTSELLER"
  },
  {
    id: "b12",
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 499,
    discountPrice: 399,
    category: "Self-Help",
    language: "English",
    description: "What the rich teach their kids about money that the poor and middle class do not! A classic guide to personal finance and investing.",
    cover: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80",
    stock: 35,
    rating: 4.85,
    reviewsCount: 95,
    isFeatured: false,
    isNewArrival: false,
    badge: "FINANCE CLASSIC"
  },
  {
    id: "b13",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 450,
    discountPrice: 349,
    category: "Self-Help",
    language: "English",
    description: "Timeless lessons on wealth, greed, and happiness doing well with money has a little to do with how smart you are and a lot to do with how you behave.",
    cover: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
    stock: 28,
    rating: 4.9,
    reviewsCount: 78,
    isFeatured: false,
    isNewArrival: true,
    badge: "POPULAR"
  },
  {
    id: "b14",
    title: "Deep Work",
    author: "Cal Newport",
    price: 499,
    discountPrice: 399,
    category: "Self-Help",
    language: "English",
    description: "Rules for focused success in a distracted world. Deep work is the ability to focus without distraction on a cognitively demanding task.",
    cover: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80",
    stock: 22,
    rating: 4.83,
    reviewsCount: 44,
    isFeatured: false,
    isNewArrival: true,
    badge: "NEW"
  },

  // Fiction (English)
  {
    id: "b15",
    title: "1984",
    author: "George Orwell",
    price: 450,
    discountPrice: 349,
    category: "Fiction",
    language: "English",
    description: "George Orwell's dystopian masterpiece about Big Brother, totalitarian surveillance, and the struggle for individual freedom.",
    cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=600&q=80",
    stock: 25,
    rating: 4.89,
    reviewsCount: 120,
    isFeatured: true,
    isNewArrival: false,
    badge: "CLASSIC"
  },
  {
    id: "b16",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 499,
    discountPrice: 399,
    category: "Fiction",
    language: "English",
    description: "Harper Lee's Pulitzer Prize-winning masterwork of honor and injustice in the Deep South through the eyes of young Scout Finch.",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
    stock: 18,
    rating: 4.93,
    reviewsCount: 105,
    isFeatured: false,
    isNewArrival: false,
    badge: "PULITZER WINNER"
  },
  {
    id: "b17",
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 399,
    discountPrice: 299,
    category: "Fiction",
    language: "English",
    description: "A shepherd's journey to find his personal legend. Santiago travels to the Egyptian pyramids in search of a treasure, discovering self-realization.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    stock: 22,
    rating: 4.88,
    reviewsCount: 75,
    isFeatured: false,
    isNewArrival: false,
    badge: "BESTSELLER"
  },

  // Mythology / Fantasy
  {
    id: "b18",
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    price: 450,
    discountPrice: 350,
    category: "Mythology",
    language: "English",
    description: "A reimagining of the world-famous Indian epic Mahabharata from Panchaali's (Draupadi's) point of view.",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    stock: 20,
    rating: 4.91,
    reviewsCount: 65,
    isFeatured: true,
    isNewArrival: false,
    badge: "BESTSELLER"
  },
  {
    id: "b19",
    title: "Immortals of Meluha",
    author: "Amish Tripathi",
    price: 350,
    discountPrice: 299,
    category: "Mythology",
    language: "English",
    description: "Book 1 of the Shiva Trilogy. 1900 BC. What we think is mythology was actually reality. Shiva arrives in Meluha to fulfill an ancient prophecy.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
    stock: 30,
    rating: 4.87,
    reviewsCount: 88,
    isFeatured: true,
    isNewArrival: false,
    badge: "POPULAR"
  },
  {
    id: "b20",
    title: "Ashwatthama (अश्वत्थामा)",
    author: "Kamleshwar",
    price: 260,
    discountPrice: null,
    category: "Mythology",
    language: "Hindi",
    description: "A profound psychological and mythological exploration of Ashwatthama's immortal curse following the Kurukshetra War.",
    cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80",
    stock: 14,
    rating: 4.79,
    reviewsCount: 22,
    isFeatured: false,
    isNewArrival: true,
    badge: "NEW"
  }
];

export const INITIAL_CATEGORIES = [
  { id: "all", name: "All Books", icon: "Grid", count: 20 },
  { id: "Fiction", name: "Fiction & Classics", icon: "BookOpen", count: 9 },
  { id: "Poetry", name: "Poetry & Verse", icon: "Feather", count: 3 },
  { id: "Self-Help", name: "Self-Help & Business", icon: "TrendingUp", count: 5 },
  { id: "Mythology", name: "Mythology & Fantasy", icon: "Sparkles", count: 3 }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Ananya Roy",
    location: "Kolkata, WB",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "BookVerse has the best collection of Hindi classic literature! Finding original Premchand hardcovers delivered to my doorstep in Kolkata was seamless."
  },
  {
    id: "t2",
    name: "Vikram Mehta",
    location: "Mumbai, MH",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "Fast 2-day delivery across India and pristine packaging. Highly recommend BookVerse for both English self-help bestsellers and Hindi poetry!"
  },
  {
    id: "t3",
    name: "Priya Sharma",
    location: "Bengaluru, KA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "The discount prices and free delivery above ₹499 are fantastic. The live order tracking in my user profile is super convenient."
  }
];

export const DEMO_USERS = {
  user: {
    id: "u1",
    name: "Shreyas Sharma",
    email: "shreyas@example.com",
    role: "customer",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    token: "demo_customer_jwt_token_12345"
  },
  admin: {
    id: "u2",
    name: "BookVerse Admin",
    email: "admin@bookverse.in",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
    token: "demo_admin_jwt_token_99999"
  }
};

export const INITIAL_REVIEWS = {
  "b1": [
    { id: "r1", userName: "Ananya Roy", rating: 5, comment: "Godaan is Premchand's masterwork. The struggle of Hori is deeply moving.", date: "2026-07-10" }
  ]
};

export const INITIAL_ORDERS = [
  {
    id: "ORD-98214",
    date: "2026-08-01",
    total: 649,
    status: "delivered",
    items: [{ id: "b1", title: "Godaan", price: 250, quantity: 1 }, { id: "b10", title: "Ikigai", price: 399, quantity: 1 }],
    shippingAddress: { fullName: "Shreyas Sharma", city: "Bengaluru", state: "KA" }
  },
  {
    id: "ORD-98215",
    date: "2026-08-05",
    total: 499,
    status: "shipped",
    items: [{ id: "b11", title: "Atomic Habits", price: 499, quantity: 1 }],
    shippingAddress: { fullName: "Ananya Roy", city: "Kolkata", state: "WB" }
  },
  {
    id: "ORD-98216",
    date: "2026-08-12",
    total: 350,
    status: "pending",
    items: [{ id: "b18", title: "The Palace of Illusions", price: 350, quantity: 1 }],
    shippingAddress: { fullName: "Vikram Mehta", city: "Mumbai", state: "MH" }
  }
];
