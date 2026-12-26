// Online Bookstore Management System (BookVerse) - Optimized Search & Self-Contained App

const { useState, useEffect, useContext, createContext, useMemo } = React;

// ----------------------------------------------------
// INITIAL CATALOG & MOCK DATA
// ----------------------------------------------------
const INITIAL_BOOKS = [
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

const INITIAL_CATEGORIES = [
  { id: "all", name: "All Books", icon: "Grid", count: 20 },
  { id: "Fiction", name: "Fiction & Classics", icon: "BookOpen", count: 9 },
  { id: "Poetry", name: "Poetry & Verse", icon: "Feather", count: 3 },
  { id: "Self-Help", name: "Self-Help & Business", icon: "TrendingUp", count: 5 },
  { id: "Mythology", name: "Mythology & Fantasy", icon: "Sparkles", count: 3 }
];

const TESTIMONIALS = [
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

const DEMO_USERS = {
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

const INITIAL_ORDERS = [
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

// Inline SVG Icon Helper Component
const Icon = ({ name, size = 20, color = 'currentColor', fill, className = '' }) => {
  const icons = {
    BookOpen: <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />,
    Heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>,
    HeartFill: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>,
    Feather: <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L3 13.25V21h7.75l9.49-9.49zM16 8L2 22"/>,
    Sparkles: <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3Z"/>,
    TrendingUp: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    Trash2: <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></>,
    Edit: <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>,
    Search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    ShoppingBag: <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>,
    User: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    Users: <><path d="M17 21v-2a4 4 0 0 0-3-3.87"/><path d="M9 21v-2a4 4 0 0 0-4-3.87"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><circle cx="16" cy="3.13" r="4"/></>,
    Star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    Plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    Check: <polyline points="20 6 9 17 4 12"/>,
    X: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    ChevronRight: <polyline points="9 18 15 12 9 6"/>,
    ArrowLeft: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    Grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
    ShieldCheck: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></>,
    Truck: <><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>,
    Rupee: <text x="6" y="18" fontSize="18" fontWeight="bold" fill="currentColor">₹</text>,
    Package: <><path d="M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.79 0l-8-4a2 2 0 0 1-1.1-1.8V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z"/><polyline points="2.32 6.16 12 11 21.68 6.16"/><line x1="12" y1="22.76" x2="12" y2="11"/></>,
    LogOut: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    LayoutDashboard: <><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></>,
    Menu: <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    AlertCircle: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    Sun: <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    Moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  };

  const resolvedFill = fill ? fill : (name === 'HeartFill' ? 'currentColor' : 'none');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={resolvedFill}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ color: color }}
    >
      {icons[name] || <circle cx="12" cy="12" r="10" />}
    </svg>
  );
};

// Global Contexts
const ThemeContext = createContext();
const AuthContext = createContext();
const BookContext = createContext();
const CartContext = createContext();
const OrderContext = createContext();
const WishlistContext = createContext();
const ToastContext = createContext();

// Theme Provider (Dark Mode / Light Mode with OS Preference & LocalStorage)
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('bv_theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bv_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
};

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <button
      className={`theme-switch-pill ${isDark ? 'dark' : 'light'}`}
      onClick={toggleTheme}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle dark mode"
    >
      <span className="theme-switch-indicator"></span>
      <span className={`theme-pill-icon ${!isDark ? 'active' : 'inactive'}`}>
        <Icon name="Sun" size={16} />
      </span>
      <span className={`theme-pill-icon ${isDark ? 'active' : 'inactive'}`}>
        <Icon name="Moon" size={16} />
      </span>
    </button>
  );
}

// Toast Notifications Provider
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <Icon name={t.type === 'success' ? 'Check' : 'Sparkles'} size={18} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// Main Application Component
function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeBookId, setActiveBookId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewBook, setQuickViewBook] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Registered Users Database (Persistent)
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('bv_users_db');
    return saved ? JSON.parse(saved) : [
      { id: 'u1', name: 'BookVerse Admin', email: 'admin@bookverse.in', password: 'admin', role: 'admin', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80' },
      { id: 'u2', name: 'Shreyas Sharma', email: 'shreyas@example.com', password: 'user', role: 'customer', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' }
    ];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bv_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => { localStorage.setItem('bv_users_db', JSON.stringify(registeredUsers)); }, [registeredUsers]);
  useEffect(() => { localStorage.setItem('bv_user', JSON.stringify(currentUser)); }, [currentUser]);

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('bv_books');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length >= 18) return parsed;
    }
    return INITIAL_BOOKS;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('bv_wishlist');
    return saved ? JSON.parse(saved) : ['b1', 'b10', 'b15'];
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('bv_cart');
    return saved ? JSON.parse(saved) : [
      { id: "b1", quantity: 1 },
      { id: "b10", quantity: 1 }
    ];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('bv_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [usersList, setUsersList] = useState([
    { id: 'u1', name: 'Shreyas Sharma', email: 'shreyas@example.com', role: 'customer', dateJoined: '2026-06-15' },
    { id: 'u2', name: 'BookVerse Admin', email: 'admin@bookverse.in', role: 'admin', dateJoined: '2026-01-01' },
    { id: 'u3', name: 'Ananya Roy', email: 'ananya@example.com', role: 'customer', dateJoined: '2026-07-20' }
  ]);

  useEffect(() => { localStorage.setItem('bv_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('bv_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('bv_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('bv_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('bv_orders', JSON.stringify(orders)); }, [orders]);

  // Clean up any orphaned cart or wishlist items when books catalog updates
  useEffect(() => {
    if (books && books.length > 0) {
      const validBookIds = new Set(books.map(b => b.id));
      setCart(prev => prev.filter(item => validBookIds.has(item.id) && item.quantity > 0));
      setWishlist(prev => prev.filter(id => validBookIds.has(id)));
    }
  }, [books]);

  // Sync catalog from Express + MongoDB backend API (http://localhost:5000/api/books)
  useEffect(() => {
    fetch('http://localhost:5000/api/books')
      .then(res => res.json())
      .then(data => {
        const bookList = Array.isArray(data) ? data : (data.books || []);
        if (bookList && bookList.length > 0) {
          const mapped = bookList.map(b => ({
            id: b._id || b.id,
            title: b.title,
            author: b.author,
            price: b.price,
            discountPrice: b.discountPrice || null,
            category: b.category,
            language: b.language,
            description: b.description,
            cover: b.coverImage || b.cover || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
            stock: b.stock,
            rating: b.rating || 4.8,
            reviewsCount: b.numReviews || b.reviewsCount || 24,
            isFeatured: b.isFeatured || false,
            isNewArrival: b.isNewArrival || false,
            badge: b.badge || null
          }));
          setBooks(mapped);
        }
      })
      .catch(err => console.log('Backend API sync notice:', err));
  }, []);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSelectedCategory('all'); // Automatically search across all categories when typing in search bar
    }
  };

  const loginUser = (email, password) => {
    const found = registeredUsers.find(
      u => u.email.toLowerCase().trim() === email.toLowerCase().trim() && u.password === password
    );
    if (found) {
      setCurrentUser(found);
      return { success: true, user: found };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const registerUser = (name, email, password) => {
    const cleanEmail = email.toLowerCase().trim();
    const existing = registeredUsers.find(u => u.email.toLowerCase().trim() === cleanEmail);
    if (existing) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `u-${Date.now()}`,
      name,
      email: cleanEmail,
      password,
      role: 'customer', // Self-registered users are strictly customers!
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=80'
    };
    setRegisteredUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const toggleWishlist = (bookId) => {
    setWishlist(prev => {
      const isSaved = prev.includes(bookId);
      if (isSaved) {
        return prev.filter(id => id !== bookId);
      } else {
        return [...prev, bookId];
      }
    });
  };

  const addToCart = (bookId, qty = 1) => {
    const targetBook = books.find(b => b.id === bookId);
    if (!targetBook || targetBook.stock <= 0) return false;

    setCart(prev => {
      const existing = prev.find(item => item.id === bookId);
      if (existing) {
        return prev.map(item => item.id === bookId ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { id: bookId, quantity: qty }];
    });
    return true;
  };

  const removeFromCart = (bookId) => {
    setCart(prev => prev.filter(item => item.id !== bookId));
  };

  const updateCartQty = (bookId, delta) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === bookId) {
            const newQty = (item.quantity || 1) + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(item => item.quantity > 0);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const addBook = (newBook) => {
    setBooks(prev => [newBook, ...prev]);
  };

  const editBook = (updatedBook) => {
    setBooks(prev => prev.map(b => b.id === updatedBook.id ? updatedBook : b));
  };

  const deleteBook = (bookId) => {
    setBooks(prev => prev.filter(b => b.id !== bookId));
    removeFromCart(bookId);
  };

  const updateUserRoleState = (userId, newRole) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
    setBooks(prev => prev.map(b => {
      const purchased = orderData.items.find(i => i.id === b.id);
      if (purchased) {
        return { ...b, stock: Math.max(0, b.stock - purchased.quantity) };
      }
      return b;
    }));
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const navigateTo = (view, bookId = null, categoryFilter = null) => {
    if (view.startsWith('admin-') && currentUser?.role !== 'admin') {
      setCurrentView('home');
      return;
    }
    setIsLoading(true);
    setCurrentView(view);
    if (bookId) setActiveBookId(bookId);
    if (categoryFilter !== null) setSelectedCategory(categoryFilter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsLoading(false), 150);
  };

  const isAdminView = currentView.startsWith('admin-');

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthContext.Provider value={{ currentUser, loginUser, registerUser, logout, registeredUsers }}>
          <BookContext.Provider value={{ books, addBook, editBook, deleteBook }}>
            <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
              <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateCartQty, clearCart }}>
                <OrderContext.Provider value={{ orders, placeOrder, updateOrderStatus }}>
                  
                  <div className="app-container">
                    {!isAdminView && (
                      <Navbar
                        currentView={currentView}
                        navigateTo={navigateTo}
                        searchQuery={searchQuery}
                        setSearchQuery={handleSearchChange}
                      />
                    )}

                    {isAdminView ? (
                      <AdminRoute currentView={currentView} navigateTo={navigateTo}>
                        <AdminLayout currentView={currentView} navigateTo={navigateTo}>
                          {currentView === 'admin-dashboard' && <AdminDashboardOverview navigateTo={navigateTo} />}
                          {currentView === 'admin-books' && <AdminManageBooks navigateTo={navigateTo} />}
                          {currentView === 'admin-orders' && <AdminManageOrders navigateTo={navigateTo} />}
                          {currentView === 'admin-users' && <AdminManageUsers navigateTo={navigateTo} />}
                        </AdminLayout>
                      </AdminRoute>
                    ) : (
                      <main className="main-content">
                        {currentView === 'home' && (
                          <HomePage
                            navigateTo={navigateTo}
                            setQuickViewBook={setQuickViewBook}
                            isLoading={isLoading}
                          />
                        )}
                        {currentView === 'books' && (
                          <BookListingPage
                            navigateTo={navigateTo}
                            searchQuery={searchQuery}
                            setSearchQuery={handleSearchChange}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                            setQuickViewBook={setQuickViewBook}
                            isLoading={isLoading}
                          />
                        )}
                        {currentView === 'book-detail' && <BookDetailPage bookId={activeBookId} navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />}
                        {currentView === 'cart' && <CartPage navigateTo={navigateTo} />}
                        {currentView === 'checkout' && <CheckoutPage navigateTo={navigateTo} />}
                        {currentView === 'wishlist' && <WishlistPage navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />}
                        {currentView === 'auth' && <AuthPage navigateTo={navigateTo} />}
                        {currentView === 'profile' && <ProfilePage navigateTo={navigateTo} />}
                        {currentView === '404' && <NotFoundPage navigateTo={navigateTo} />}
                      </main>
                    )}

                    {quickViewBook && !isAdminView && (
                      <QuickViewModal
                        book={quickViewBook}
                        onClose={() => setQuickViewBook(null)}
                        navigateTo={navigateTo}
                      />
                    )}

                    {!isAdminView && <Footer navigateTo={navigateTo} />}
                  </div>

                </OrderContext.Provider>
              </CartContext.Provider>
            </WishlistContext.Provider>
          </BookContext.Provider>
        </AuthContext.Provider>
      </ToastProvider>
    </ThemeProvider>
  );
}

// ----------------------------------------------------
// STOREFRONT NAVBAR
// ----------------------------------------------------
function Navbar({ currentView, navigateTo, searchQuery, setSearchQuery }) {
  const { currentUser, logout } = useContext(AuthContext);
  const { books } = useContext(BookContext);
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const validWishlistCount = useMemo(() => {
    if (!books || books.length === 0) return wishlist.length;
    const validIds = new Set(books.map(b => b.id));
    return wishlist.filter(id => validIds.has(id)).length;
  }, [wishlist, books]);

  const cartItemCount = useMemo(() => {
    if (!books || books.length === 0) return cart.reduce((total, item) => total + (item.quantity || 0), 0);
    const validIds = new Set(books.map(b => b.id));
    return cart
      .filter(item => validIds.has(item.id))
      .reduce((total, item) => total + (Number(item.quantity) || 0), 0);
  }, [cart, books]);

  const filteredSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return books.filter(b => 
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.language.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery, books]);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand-logo" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem' }} onClick={() => navigateTo('home')}>
          <Icon name="BookOpen" size={28} color="var(--blue-600)" />
          <span style={{ color: 'var(--text-main)', fontFamily: 'var(--font-serif)', fontWeight: 800 }}>BookVerse</span>
        </div>

        <div className="search-box">
          <div className="search-input-wrapper">
            <Icon name="Search" size={18} color="var(--text-muted)" />
            <input
              type="text"
              className="search-input"
              placeholder="Search Godaan, Ikigai, Premchand, Atomic Habits, 1984..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => { if (currentView !== 'books') navigateTo('books'); }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <Icon name="X" size={16} color="var(--text-muted)" />
              </button>
            )}
          </div>

          {searchQuery.trim() && filteredSearchResults.length > 0 && (
            <div className="search-results-dropdown">
              {filteredSearchResults.map(book => (
                <div
                  key={book.id}
                  className="search-item"
                  onClick={() => {
                    setSearchQuery('');
                    navigateTo('book-detail', book.id);
                  }}
                >
                  <img src={book.cover} alt={book.title} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>{book.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{book.author} • ₹{book.discountPrice || book.price}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} />
        </button>

        <nav className={`nav-actions ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <ThemeToggleButton />

          <button className={`nav-btn ${currentView === 'books' ? 'active' : ''}`} onClick={() => { navigateTo('books'); setMobileMenuOpen(false); }}>
            <span className="nav-icon-wrapper">
              <Icon name="BookOpen" size={19} />
            </span>
            <span>Catalog</span>
          </button>

          <button className={`nav-btn ${currentView === 'wishlist' ? 'active' : ''}`} onClick={() => { navigateTo('wishlist'); setMobileMenuOpen(false); }}>
            <span className="nav-icon-wrapper">
              <Icon name="Heart" size={19} />
              {validWishlistCount > 0 && <span className="cart-badge">{validWishlistCount}</span>}
            </span>
            <span>Wishlist</span>
          </button>

          <button className={`nav-btn ${currentView === 'cart' ? 'active' : ''}`} onClick={() => { navigateTo('cart'); setMobileMenuOpen(false); }}>
            <span className="nav-icon-wrapper">
              <Icon name="ShoppingBag" size={19} />
              {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </span>
            <span>Cart</span>
          </button>

          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button
                className="nav-btn"
                style={{ background: 'var(--blue-50)', borderRadius: 'var(--radius-full)' }}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontWeight: 700 }}>{currentUser.name.split(' ')[0]}</span>
                {currentUser.role === 'admin' && (
                  <span className="badge badge-featured" style={{ fontSize: '0.65rem' }}>ADMIN</span>
                )}
              </button>

              {showDropdown && (
                <div
                  className="search-results-dropdown"
                  style={{ right: 0, left: 'auto', width: 220, padding: '0.5rem 0' }}
                  onClick={() => setShowDropdown(false)}
                >
                  <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700 }}>{currentUser.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                  </div>

                  <div className="search-item" onClick={() => navigateTo('profile')} style={{ padding: '0.6rem 1rem' }}>
                    <Icon name="User" size={16} />
                    <span>My Profile & Orders</span>
                  </div>

                  {currentUser.role === 'admin' && (
                    <div className="search-item" onClick={() => navigateTo('admin-dashboard')} style={{ padding: '0.6rem 1rem', color: 'var(--blue-600)', fontWeight: 700 }}>
                      <Icon name="ShieldCheck" size={16} />
                      <span>Admin Dashboard</span>
                    </div>
                  )}

                  <div className="search-item" onClick={logout} style={{ padding: '0.6rem 1rem', color: 'var(--danger)' }}>
                    <Icon name="LogOut" size={16} />
                    <span>Log Out</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => { navigateTo('auth'); setMobileMenuOpen(false); }}>
              <Icon name="User" size={16} />
              <span>Sign In</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

// ----------------------------------------------------
// HOMEPAGE
// ----------------------------------------------------
function HomePage({ navigateTo, setQuickViewBook, isLoading }) {
  const { books } = useContext(BookContext);
  const featuredBooks = books.filter(b => b.isFeatured).slice(0, 4);

  return (
    <div>
      <section className="hero-banner">
        <div className="hero-content">
          <span className="badge badge-featured" style={{ marginBottom: '1rem', display: 'inline-block', background: 'var(--blue-600)' }}>
            INDIAN & INTERNATIONAL LITERATURE
          </span>
          <h1>Discover Stories in <span>Every Language</span>.</h1>
          <p>Explore classic Hindi masterpieces by Premchand alongside international bestsellers like <em>Atomic Habits</em>, <em>Ikigai</em>, and <em>1984</em>.</p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigateTo('books')}>
              <span>Browse Books ({books.length})</span>
              <Icon name="ChevronRight" size={18} />
            </button>
            <button className="btn btn-outline btn-lg" style={{ color: '#fff', borderColor: 'var(--blue-400)' }} onClick={() => navigateTo('books', null, 'Fiction')}>
              Explore Fiction
            </button>
          </div>
        </div>

        <div className="hero-book-showcase">
          <img src={books[0]?.cover || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'} alt="Godaan Cover" />
          <span className="hero-badge-tag">Hindi Classic • ₹250</span>
        </div>
      </section>

      <section style={{ marginBottom: '3.5rem' }}>
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Browse curated collections</span>
        </div>

        <div className="categories-grid">
          {INITIAL_CATEGORIES.map(cat => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => navigateTo('books', null, cat.id)}
            >
              <div className="category-icon-box">
                <Icon name={cat.icon} size={24} />
              </div>
              <div className="category-title">{cat.name}</div>
              <div className="category-count">{cat.count} Titles Available</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '3.5rem' }}>
        <div className="section-header">
          <h2 className="section-title">Featured Highlights</h2>
          <button className="btn btn-outline btn-sm" onClick={() => navigateTo('books')}>View All ({books.length})</button>
        </div>

        {isLoading ? (
          <div className="books-grid">
            {[1, 2, 3, 4].map(n => <BookCardSkeleton key={n} />)}
          </div>
        ) : (
          <div className="books-grid">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />
            ))}
          </div>
        )}
      </section>

      <section style={{ marginBottom: '3.5rem' }}>
        <div className="section-header">
          <h2 className="section-title">What Our Readers Say</h2>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Trusted by over 10,000 readers across India</span>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="testimonial-card">
              <div>
                <div style={{ color: 'var(--warning)', marginBottom: '0.6rem' }}>
                  {'★'.repeat(t.rating)}
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.6 }}>"{t.comment}"</p>
              </div>

              <div className="testimonial-user">
                <img src={t.avatar} alt={t.name} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ----------------------------------------------------
// BOOK CARD COMPONENT
// ----------------------------------------------------
function BookCard({ book, navigateTo, setQuickViewBook }) {
  const { cart, addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { addToast } = useContext(ToastContext);

  const [isJustAdded, setIsJustAdded] = useState(false);
  const [isHeartBouncing, setIsHeartBouncing] = useState(false);

  const isSaved = wishlist.includes(book.id);
  const isInCart = cart.some(item => item.id === book.id);

  const finalPrice = book.discountPrice || book.price;
  const hasDiscount = book.discountPrice && book.discountPrice < book.price;
  const discountPercent = hasDiscount ? Math.round(((book.price - book.discountPrice) / book.price) * 100) : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isJustAdded) return;

    if (addToCart(book.id, 1)) {
      setIsJustAdded(true);
      addToast(`Added "${book.title}" to cart!`, 'success');
      setTimeout(() => {
        setIsJustAdded(false);
      }, 1500);
    } else {
      addToast('Sorry, this book is currently out of stock.', 'error');
    }
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    setIsHeartBouncing(true);
    setTimeout(() => setIsHeartBouncing(false), 200);

    toggleWishlist(book.id);
    if (!isSaved) {
      addToast(`Saved "${book.title}" to Wishlist!`, 'success');
    } else {
      addToast(`Removed "${book.title}" from Wishlist`, 'info');
    }
  };

  return (
    <div className="book-card" onClick={() => navigateTo('book-detail', book.id)}>
      <div className="book-cover-wrapper">
        <img className="book-cover-img" src={book.cover} alt={book.title} />

        <button
          className={`wishlist-heart-btn ${isSaved ? 'active' : ''} ${isHeartBouncing ? 'bounce' : ''}`}
          onClick={handleWishlistToggle}
          title={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
          aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Icon
            name="Heart"
            size={18}
            color={isSaved ? "var(--danger)" : "var(--text-muted)"}
            fill={isSaved ? "var(--danger)" : "none"}
          />
        </button>
        
        <div className="book-badge-container">
          {book.stock === 0 ? (
            <span className="badge badge-out-of-stock">Out of Stock</span>
          ) : book.stock <= 3 ? (
            <span className="badge badge-low-stock">Only {book.stock} left!</span>
          ) : null}
          {hasDiscount && <span className="badge badge-discount">{discountPercent}% OFF</span>}
          {book.badge && !hasDiscount && <span className="badge badge-featured">{book.badge}</span>}
          {book.isNewArrival && <span className="badge badge-new">NEW</span>}
        </div>

        <button className="quick-view-btn" onClick={(e) => { e.stopPropagation(); setQuickViewBook(book); }}>Quick View</button>
      </div>

      <div className="book-info">
        <span className="book-category">{book.category} • {book.language}</span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <div className="book-rating-row">
          <Icon name="Star" size={14} color="var(--warning)" />
          <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{book.rating || 4.8}</span>
          <span>({book.reviewsCount || 24} reviews)</span>
        </div>

        <div className="book-footer">
          <div className="book-price-box">
            <span className="book-price">₹{finalPrice}</span>
            {hasDiscount && <span className="original-price-strike">₹{book.price}</span>}
          </div>

          {book.stock === 0 ? (
            <button className="btn btn-sm" disabled style={{ opacity: 0.5, cursor: 'not-allowed', background: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
              Out of Stock
            </button>
          ) : isJustAdded ? (
            <button className="btn btn-sm btn-added-success" disabled onClick={(e) => e.stopPropagation()}>
              <Icon name="Check" size={15} />
              <span>Added ✓</span>
            </button>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={handleAddToCart}>
              <Icon name="ShoppingBag" size={15} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function BookCardSkeleton() {
  return (
    <div className="book-card-skeleton">
      <div className="skeleton-shimmer"></div>
    </div>
  );
}

function BookSkeletonGrid({ count = 8 }) {
  return (
    <div className="books-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-text"></div>
          <div className="skeleton-text-sm"></div>
          <div className="skeleton-text-sm" style={{ width: '40%' }}></div>
          <div className="skeleton-button"></div>
        </div>
      ))}
    </div>
  );
}

// ----------------------------------------------------
// BOOK LISTING PAGE
// ----------------------------------------------------
function BookListingPage({ navigateTo, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, setQuickViewBook, isLoading }) {
  const { books } = useContext(BookContext);

  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);

  const safeBooks = Array.isArray(books) ? books : [];

  const filteredBooks = useMemo(() => {
    return safeBooks.filter(b => {
      const q = searchQuery ? searchQuery.trim().toLowerCase() : '';
      const matchesSearch = !q || (
        (b.title && b.title.toLowerCase().includes(q)) ||
        (b.author && b.author.toLowerCase().includes(q)) ||
        (b.category && b.category.toLowerCase().includes(q)) ||
        (b.language && b.language.toLowerCase().includes(q)) ||
        (b.description && b.description.toLowerCase().includes(q))
      );
      const matchesCategory = q ? true : (selectedCategory === 'all' || b.category === selectedCategory);
      const matchesLang = selectedLanguage === 'all' || b.language === selectedLanguage;

      return matchesSearch && matchesCategory && matchesLang;
    }).sort((a, b) => {
      const priceA = a.discountPrice || a.price;
      const priceB = b.discountPrice || b.price;

      if (sortBy === 'price-low' || sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-high' || sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [safeBooks, searchQuery, selectedCategory, selectedLanguage, sortBy]);

  const displayedBooks = (filteredBooks || []).slice(0, visibleCount);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--text-main)' }}>
          {searchQuery && searchQuery.trim() ? `Search Results for "${searchQuery}" (${filteredBooks.length})` : `Book Catalog (${filteredBooks.length})`}
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Browse Hindi and English literature across Fiction, Poetry, Self-Help, and Mythology.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.2rem', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {INITIAL_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`btn btn-sm ${selectedCategory === cat.id && (!searchQuery || !searchQuery.trim()) ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => { setSelectedCategory(cat.id); setVisibleCount(8); if (searchQuery) setSearchQuery(''); }}
            >
              <Icon name={cat.icon} size={14} />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            <button className={`btn btn-sm ${selectedLanguage === 'all' ? 'btn-secondary' : 'btn-outline'}`} onClick={() => setSelectedLanguage('all')}>All</button>
            <button className={`btn btn-sm ${selectedLanguage === 'Hindi' ? 'btn-secondary' : 'btn-outline'}`} onClick={() => setSelectedLanguage('Hindi')}>Hindi</button>
            <button className={`btn btn-sm ${selectedLanguage === 'English' ? 'btn-secondary' : 'btn-outline'}`} onClick={() => setSelectedLanguage('English')}>English</button>
          </div>

          <select
            className="form-control"
            style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.85rem', fontWeight: 600 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Sort by Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <BookSkeletonGrid count={8} />
      ) : displayedBooks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="Search" size={36} /></div>
          <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', marginBottom: '0.5rem' }}>No Matching Books Found</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Try searching for Premchand, Ikigai, 1984, Atomic Habits, or resetting your search filter.</p>
          <button className="btn btn-primary btn-sm" onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedLanguage('all'); }}>Reset Search & Filters</button>
        </div>
      ) : (
        <>
          <div className="books-grid">
            {displayedBooks.map(book => (
              <BookCard key={book.id} book={book} navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />
            ))}
          </div>

          {visibleCount < filteredBooks.length && (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <button
                className="btn btn-outline btn-lg"
                onClick={() => setVisibleCount(prev => prev + 8)}
              >
                Load More Books ({filteredBooks.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ----------------------------------------------------
// WISHLIST PAGE
// ----------------------------------------------------
function WishlistPage({ navigateTo, setQuickViewBook }) {
  const { books } = useContext(BookContext);
  const { wishlist } = useContext(WishlistContext);

  const savedBooks = books.filter(b => wishlist.includes(b.id));

  if (savedBooks.length === 0) {
    return (
      <div className="empty-cart-card">
        <div className="empty-icon-box">
          <Icon name="Heart" size={40} color="var(--danger)" />
        </div>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Your Wishlist is Empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.8rem' }}>Save your favorite books to your wishlist by clicking the heart icon on any book card.</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigateTo('books')}>
          <Icon name="Grid" size={18} />
          <span>Explore Book Catalog</span>
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--text-main)' }}>My Saved Wishlist ({savedBooks.length})</h1>
        <p style={{ color: 'var(--text-muted)' }}>Keep track of books you plan to read or purchase in the future.</p>
      </div>

      <div className="books-grid">
        {savedBooks.map(book => (
          <BookCard key={book.id} book={book} navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// BOOK DETAILS PAGE
// ----------------------------------------------------
function BookDetailPage({ bookId, navigateTo, setQuickViewBook }) {
  const { books } = useContext(BookContext);
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { addToast } = useContext(ToastContext);

  const book = books.find(b => b.id === bookId) || books[0];
  const isSaved = wishlist.includes(book.id);

  const finalPrice = book.discountPrice || book.price;
  const hasDiscount = book.discountPrice && book.discountPrice < book.price;
  const discountPercent = hasDiscount ? Math.round(((book.price - book.discountPrice) / book.price) * 100) : 0;

  const relatedBooks = books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 4);

  return (
    <div>
      <div className="book-details-grid" style={{ marginBottom: '3.5rem' }}>
        <div className="details-cover-box"><img src={book.cover} alt={book.title} /></div>
        <div className="details-content">
          <span className="badge badge-featured">{book.category} • {book.language}</span>
          <h1>{book.title}</h1>
          <div className="details-author">by {book.author}</div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="details-price" style={{ margin: 0 }}>₹{finalPrice}</div>
            {hasDiscount && (
              <>
                <span style={{ fontSize: '1.2rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>₹{book.price}</span>
                <span className="badge badge-discount" style={{ fontSize: '0.85rem' }}>{discountPercent}% OFF</span>
              </>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            <Icon name="Star" size={18} color="var(--warning)" />
            <span style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>{book.rating || 4.8}</span>
            <span>({book.reviewsCount || 24} customer reviews)</span>
          </div>

          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.7 }}>{book.description}</p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary btn-lg" onClick={() => { addToCart(book.id, 1); addToast('Added to cart!', 'success'); }}>
              <Icon name="ShoppingBag" size={20} />
              <span>Add to Cart</span>
            </button>
            <button
              className={`btn ${isSaved ? 'btn-secondary' : 'btn-outline'} btn-lg`}
              onClick={() => {
                toggleWishlist(book.id);
                addToast(isSaved ? 'Removed from Wishlist' : 'Saved to Wishlist!', 'info');
              }}
            >
              <Icon name={isSaved ? "HeartFill" : "Heart"} size={20} color={isSaved ? "var(--danger)" : "var(--blue-600)"} />
              <span>{isSaved ? 'In Wishlist' : 'Add to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>

      {relatedBooks.length > 0 && (
        <section>
          <div className="section-header">
            <h2 className="section-title">Related Books in {book.category}</h2>
            <button className="btn btn-outline btn-sm" onClick={() => navigateTo('books', null, book.category)}>Explore Category</button>
          </div>

          <div className="books-grid">
            {relatedBooks.map(rel => (
              <BookCard key={rel.id} book={rel} navigateTo={navigateTo} setQuickViewBook={setQuickViewBook} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ----------------------------------------------------
// CART & CHECKOUT PAGES
// ----------------------------------------------------
function CartPage({ navigateTo }) {
  const { books } = useContext(BookContext);
  const { cart, removeFromCart, updateCartQty } = useContext(CartContext);
  const { addToast } = useContext(ToastContext);

  const cartDetails = cart.map(i => ({ ...i, book: books.find(b => b.id === i.id) })).filter(i => i.book);
  const subtotal = cartDetails.reduce((acc, i) => acc + (i.book.discountPrice || i.book.price) * i.quantity, 0);

  if (cartDetails.length === 0) {
    return (
      <div className="empty-cart-card">
        <div className="empty-icon-box">
          <Icon name="ShoppingBag" size={40} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.8rem' }}>Looks like you haven't added any books to your cart yet.</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigateTo('books')}>
          <Icon name="Grid" size={18} />
          <span>Shop Book Catalog Now</span>
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="free-delivery-banner">
        <Icon name="Truck" size={22} color="var(--blue-600)" />
        <div>
          {subtotal >= 499 ? (
            <span style={{ color: 'var(--success)' }}>🎉 Congratulations! Your order qualifies for <strong>FREE Delivery</strong> across India.</span>
          ) : (
            <span>Add <strong>₹{499 - subtotal}</strong> more to your cart to qualify for <strong>FREE Delivery</strong>!</span>
          )}
        </div>
      </div>

      <div className="cart-layout">
        <div>
          <table className="cart-table">
            <thead>
              <tr><th>Book</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Action</th></tr>
            </thead>
            <tbody>
              {cartDetails.map(({ id, quantity, book }) => (
                <tr key={id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <img src={book.cover} alt={book.title} style={{ width: 36, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{book.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{book.author}</div>
                      </div>
                    </div>
                  </td>
                  <td>₹{book.discountPrice || book.price}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => updateCartQty(id, -1)}>-</button>
                      <span style={{ fontWeight: 700, padding: '0 0.4rem' }}>{quantity}</span>
                      <button className="btn btn-outline btn-sm" onClick={() => updateCartQty(id, 1)}>+</button>
                    </div>
                  </td>
                  <td style={{ fontWeight: 700 }}>₹{(book.discountPrice || book.price) * quantity}</td>
                  <td>
                    <button onClick={() => { removeFromCart(id); addToast('Removed book from cart', 'info'); }} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                      <Icon name="Trash2" size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary-card">
          <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1.2rem', color: 'var(--text-main)' }}>Order Summary</h3>
          <div className="summary-row"><span>Items Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summary-row"><span>Shipping Fee</span><span style={{ color: subtotal >= 499 ? 'var(--success)' : 'var(--text-main)', fontWeight: 700 }}>{subtotal >= 499 ? 'FREE' : '₹50'}</span></div>
          <div className="summary-total"><span>Grand Total</span><span>₹{subtotal >= 499 ? subtotal : subtotal + 50}</span></div>
          <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1.5rem' }} onClick={() => navigateTo('checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckoutPage({ navigateTo }) {
  const { placeOrder } = useContext(OrderContext);
  const { cart } = useContext(CartContext);
  const { books } = useContext(BookContext);
  const { addToast } = useContext(ToastContext);

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const cartDetails = cart.map(i => ({ ...i, book: books.find(b => b.id === i.id) })).filter(i => i.book);
  const subtotal = cartDetails.reduce((acc, i) => acc + (i.book.discountPrice || i.book.price) * i.quantity, 0);

  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const shippingFee = subtotal >= 499 ? 0 : 50;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'BOOK10') {
      setDiscountPercent(10);
      addToast('Coupon BOOK10 applied! 10% discount added.', 'success');
    } else {
      addToast('Invalid coupon code. Try BOOK10', 'error');
    }
  };

  const handlePlace = () => {
    placeOrder({
      total: grandTotal,
      subtotal,
      discountAmount,
      shipping: shippingFee,
      paymentMethod: 'UPI',
      shippingAddress: { fullName: 'Shreyas Sharma', street: 'MG Road', city: 'Bengaluru', state: 'KA', zip: '560001', country: 'India' },
      items: cartDetails.map(i => ({ id: i.book.id, title: i.book.title, price: i.book.discountPrice || i.book.price, quantity: i.quantity, cover: i.book.cover }))
    });
    addToast('Order placed successfully!', 'success');
    navigateTo('profile');
  };

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', background: 'var(--bg-surface)', padding: '2.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-subtle)' }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', textAlign: 'center', marginBottom: '1rem' }}>Complete Checkout</h2>
      
      <div className="free-delivery-banner" style={{ margin: '1.2rem 0', justifyContent: 'center' }}>
        <Icon name="Truck" size={20} color="var(--blue-600)" />
        <span>{subtotal >= 499 ? 'Eligible for Free Delivery' : 'Standard Delivery ₹50'}</span>
      </div>

      <div style={{ background: 'var(--blue-50)', padding: '1.2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Items Subtotal:</span>
          <span style={{ fontWeight: 600 }}>₹{subtotal}</span>
        </div>
        {discountAmount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--success)' }}>
            <span>Coupon Discount (10%):</span>
            <span style={{ fontWeight: 700 }}>-₹{discountAmount}</span>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Delivery Fee:</span>
          <span style={{ color: shippingFee === 0 ? 'var(--success)' : 'var(--text-main)', fontWeight: 700 }}>
            {shippingFee === 0 ? 'FREE' : '₹50'}
          </span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '0.75rem 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800 }}>
          <span>Grand Total:</span>
          <span style={{ color: 'var(--blue-600)' }}>₹{grandTotal}</span>
        </div>
      </div>

      {/* Coupon Input Form */}
      <form onSubmit={handleApplyCoupon} style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', textAlign: 'left' }}>
          Have a coupon code? (Try BOOK10)
        </label>
        <div className="coupon-box">
          <input
            type="text"
            className="form-control"
            placeholder="Enter coupon (e.g. BOOK10)"
            value={couponCode}
            onChange={e => setCouponCode(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-outline btn-sm">Apply</button>
        </div>
        {discountPercent > 0 && (
          <div className="coupon-tag">
            <Icon name="Check" size={14} />
            <span>BOOK10 Applied! 10% Off Total Order</span>
          </div>
        )}
      </form>

      <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handlePlace}>
        Confirm & Place Order (₹{grandTotal})
      </button>
    </div>
  );
}

// ----------------------------------------------------
// CUSTOM 404 PAGE
// ----------------------------------------------------
function NotFoundPage({ navigateTo }) {
  return (
    <div className="error-404-container">
      <div className="empty-icon-box">
        <Icon name="AlertCircle" size={48} color="var(--blue-600)" />
      </div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', marginBottom: '0.8rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
      <button className="btn btn-primary btn-lg" onClick={() => navigateTo('home')}>
        <Icon name="ArrowLeft" size={18} />
        <span>Back to Home</span>
      </button>
    </div>
  );
}

function AuthPage({ navigateTo }) {
  const { loginUser, registerUser } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);

  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please enter both email and password.', 'error');
      return;
    }
    const res = loginUser(email, password);
    if (res.success) {
      addToast(`Welcome back, ${res.user.name}!`, 'success');
      if (res.user.role === 'admin') {
        navigateTo('admin-dashboard');
      } else {
        navigateTo('home');
      }
    } else {
      addToast(res.message, 'error');
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }
    const res = registerUser(name, email, password);
    if (res.success) {
      addToast(`Account created successfully! Welcome, ${res.user.name}`, 'success');
      navigateTo('home');
    } else {
      addToast(res.message, 'error');
    }
  };

  return (
    <div style={{ maxWidth: 440, margin: '3rem auto', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, borderRadius: '50%', background: 'var(--blue-50)', color: 'var(--blue-600)', marginBottom: '0.8rem' }}>
          <Icon name="BookOpen" size={32} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.3rem' }}>
          {activeTab === 'login' ? 'Sign In to BookVerse' : 'Create Customer Account'}
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {activeTab === 'login' ? 'Access your orders, wishlist, and recommendations' : 'Join thousands of book lovers across India'}
        </p>
      </div>

      {/* Tab Selector */}
      <div style={{ display: 'flex', background: 'var(--blue-50)', padding: 4, borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
        <button
          type="button"
          onClick={() => setActiveTab('login')}
          style={{ flex: 1, padding: '8px 16px', borderRadius: 'var(--radius-sm)', border: 'none', background: activeTab === 'login' ? 'var(--bg-surface)' : 'transparent', color: activeTab === 'login' ? 'var(--blue-600)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease' }}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('register')}
          style={{ flex: 1, padding: '8px 16px', borderRadius: 'var(--radius-sm)', border: 'none', background: activeTab === 'register' ? 'var(--bg-surface)' : 'transparent', color: activeTab === 'register' ? 'var(--blue-600)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease' }}
        >
          Register
        </button>
      </div>

      {activeTab === 'login' ? (
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: 6 }}>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="e.g. admin@bookverse.in or user@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Password</label>
              <button
                type="button"
                onClick={() => setShowForgotBox(!showForgotBox)}
                style={{ background: 'none', border: 'none', color: 'var(--blue-600)', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600 }}
              >
                Forgot Password?
              </button>
            </div>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password..."
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {showForgotBox && (
            <div style={{ padding: '0.8rem 1rem', background: 'var(--blue-50)', border: '1px solid var(--blue-200)', borderRadius: 'var(--radius-md)', fontSize: '0.82rem', color: 'var(--text-main)', textAlign: 'left' }}>
              <div>🔑 <strong>Master Admin Recovery:</strong></div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '4px 0 8px' }}>
                Admin Email: <code style={{ color: 'var(--blue-600)', fontWeight: 700 }}>admin@bookverse.in</code><br />
                Default Password: <code style={{ color: 'var(--blue-600)', fontWeight: 700 }}>admin</code>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setEmail('admin@bookverse.in');
                  setPassword('admin');
                  setShowForgotBox(false);
                  addToast('Autofilled Admin credentials! Click Sign In below.', 'info');
                }}
                style={{ width: '100%', fontSize: '0.78rem' }}
              >
                Auto-fill Admin Credentials
              </button>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.5rem' }}>
            <Icon name="User" size={18} />
            <span>Sign In</span>
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: 6 }}>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Ananya Roy"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: 6 }}>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="e.g. ananya@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: 6 }}>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Create a password..."
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.5rem' }}>
            <span>Create Account</span>
          </button>
        </form>
      )}
    </div>
  );
}

function ProfilePage({ navigateTo }) {
  const { currentUser } = useContext(AuthContext);
  const { orders } = useContext(OrderContext);

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-main)', marginBottom: '1.5rem' }}>User Profile - {currentUser?.name}</h2>
      <p style={{ color: 'var(--text-muted)' }}>Role: <strong style={{ color: 'var(--blue-600)' }}>{currentUser?.role.toUpperCase()}</strong></p>
      <h3 style={{ marginTop: '2rem', fontFamily: 'var(--font-serif)' }}>Order History ({orders.length})</h3>
      {orders.map(o => (
        <div key={o.id} style={{ background: 'var(--bg-surface)', padding: '1.2rem', margin: '1rem 0', borderRadius: 'var(--radius-md)', border: '1px solid var(--blue-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700 }}>Order #{o.id}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Date: {o.date}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 800, color: 'var(--text-main)' }}>₹{o.total}</div>
            <span className="badge badge-stock">{o.status.toUpperCase()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function QuickViewModal({ book, onClose, navigateTo }) {
  const { addToCart } = useContext(CartContext);
  const { addToast } = useContext(ToastContext);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}><Icon name="X" size={20} /></button>
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '1.5rem' }}>
          <img src={book.cover} alt={book.title} style={{ width: '100%', borderRadius: 'var(--radius-md)' }} />
          <div>
            <span className="badge badge-featured">{book.category} • {book.language}</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', margin: '0.5rem 0', color: 'var(--text-main)' }}>{book.title}</h2>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.8rem' }}>by {book.author}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>₹{book.discountPrice || book.price}</div>
            <button className="btn btn-primary btn-md" onClick={() => { addToCart(book.id, 1); addToast('Added to cart!', 'success'); onClose(); }}>
              <Icon name="ShoppingBag" size={16} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// ADMIN DASHBOARD
// ----------------------------------------------------
function AdminRoute({ children, navigateTo }) {
  const { currentUser } = useContext(AuthContext);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-xl)', margin: '3rem auto', maxWidth: 550, border: '1px solid var(--blue-200)' }}>
        <Icon name="ShieldCheck" size={54} color="var(--danger)" />
        <h2 style={{ fontFamily: 'var(--font-serif)', marginTop: '1.5rem', marginBottom: '0.8rem', color: 'var(--text-main)' }}>Access Denied (Admin Only)</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>You must be logged in as an Administrator to view the Admin Panel.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-primary btn-sm" onClick={() => navigateTo('auth')}>Log in as Admin</button>
          <button className="btn btn-outline btn-sm" onClick={() => navigateTo('home')}>Return to Store</button>
        </div>
      </div>
    );
  }

  return children;
}

function AdminLayout({ children, currentView, navigateTo }) {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <div className="admin-wrapper">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <Icon name="BookOpen" size={26} color="var(--blue-400)" />
          <span>BookVerse Admin</span>
        </div>

        <nav className="admin-sidebar-nav">
          <button className={`admin-nav-item ${currentView === 'admin-dashboard' ? 'active' : ''}`} onClick={() => navigateTo('admin-dashboard')}><Icon name="LayoutDashboard" size={18} /><span>Dashboard</span></button>
          <button className={`admin-nav-item ${currentView === 'admin-books' ? 'active' : ''}`} onClick={() => navigateTo('admin-books')}><Icon name="BookOpen" size={18} /><span>Manage Books</span></button>
          <button className={`admin-nav-item ${currentView === 'admin-orders' ? 'active' : ''}`} onClick={() => navigateTo('admin-orders')}><Icon name="Package" size={18} /><span>Manage Orders</span></button>
          <button className={`admin-nav-item ${currentView === 'admin-users' ? 'active' : ''}`} onClick={() => navigateTo('admin-users')}><Icon name="Users" size={18} /><span>Manage Users</span></button>
          <div style={{ margin: '1.5rem 0', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}></div>
          <button className="admin-nav-item" onClick={() => navigateTo('home')}><Icon name="ArrowLeft" size={18} /><span>Back to Storefront</span></button>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <button className="admin-nav-item" style={{ color: 'var(--danger-bg)' }} onClick={logout}><Icon name="LogOut" size={18} /><span>Sign Out</span></button>
        </div>
      </aside>

      <div className="admin-main-area">
        <header className="admin-topbar">
          <div className="admin-topbar-title">
            {currentView === 'admin-dashboard' && 'Dashboard Analytics & Metrics'}
            {currentView === 'admin-books' && 'Manage Book Inventory'}
            {currentView === 'admin-orders' && 'Manage Customer Orders'}
            {currentView === 'admin-users' && 'Manage Registered Users'}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <ThemeToggleButton />
            <div className="admin-user-badge">
              <img src={currentUser?.avatar} alt={currentUser?.name} style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
              <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                Admin: <strong>{currentUser?.name}</strong>
              </span>
            </div>
          </div>
        </header>

        <div className="admin-content-area" style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function AdminDashboardOverview({ navigateTo }) {
  const { books } = useContext(BookContext);
  const { orders } = useContext(OrderContext);
  const { usersList } = useContext(AuthContext);

  const totalBooks = books.length;
  const totalOrders = orders.length;
  const totalUsers = usersList.length;
  const totalRevenue = orders.reduce((acc, o) => acc + (o.status !== 'cancelled' ? o.total : 0), 0);

  const categoryCounts = useMemo(() => {
    const counts = { Fiction: 0, Poetry: 0, 'Self-Help': 0, Mythology: 0 };
    books.forEach(b => {
      if (counts[b.category] !== undefined) counts[b.category]++;
      else counts[b.category] = 1;
    });
    return counts;
  }, [books]);

  const statusCounts = useMemo(() => {
    const counts = { pending: 0, shipped: 0, delivered: 0, cancelled: 0 };
    orders.forEach(o => {
      if (counts[o.status] !== undefined) counts[o.status]++;
    });
    return counts;
  }, [orders]);

  return (
    <div>
      <div className="stats-overview">
        <div className="stat-card"><div className="stat-icon"><Icon name="BookOpen" size={24} /></div><div><div className="stat-value">{totalBooks}</div><div className="stat-label">Total Catalog Books</div></div></div>
        <div className="stat-card"><div className="stat-icon"><Icon name="Package" size={24} /></div><div><div className="stat-value">{totalOrders}</div><div className="stat-label">Total Customer Orders</div></div></div>
        <div className="stat-card"><div className="stat-icon"><Icon name="Users" size={24} /></div><div><div className="stat-value">{totalUsers}</div><div className="stat-label">Registered Users</div></div></div>
        <div className="stat-card"><div className="stat-icon"><Icon name="Rupee" size={24} /></div><div><div className="stat-value">₹{totalRevenue}</div><div className="stat-label">Total Revenue Sum</div></div></div>
      </div>

      <div className="admin-dashboard-charts-grid">
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--blue-200)', borderRadius: 'var(--radius-lg)', padding: '1.8rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '1.2rem' }}>Books by Category (Bar Chart)</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const maxCount = Math.max(...Object.values(categoryCounts), 1);
              const percent = Math.round((count / maxCount) * 100);
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    <span>{cat}</span>
                    <span>{count} titles</span>
                  </div>
                  <div className="admin-chart-bar-bg">
                    <div className="admin-chart-bar-fill" style={{ width: `${percent}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--blue-200)', borderRadius: 'var(--radius-lg)', padding: '1.8rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '1.2rem' }}>Order Status Breakdown</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: 'var(--blue-50)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center', borderLeft: '4px solid var(--blue-600)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{statusCounts.pending}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Pending</div>
            </div>

            <div style={{ background: 'var(--blue-50)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center', borderLeft: '4px solid var(--text-main)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{statusCounts.shipped}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Shipped</div>
            </div>

            <div style={{ background: 'var(--blue-50)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center', borderLeft: '4px solid var(--success)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)' }}>{statusCounts.delivered}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Delivered</div>
            </div>

            <div style={{ background: 'var(--blue-50)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center', borderLeft: '4px solid var(--danger)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--danger)' }}>{statusCounts.cancelled}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Cancelled</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--blue-200)', borderRadius: 'var(--radius-lg)', padding: '1.8rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text-main)' }}>Recent Orders Overview</h3>
          <button className="btn btn-outline btn-sm" onClick={() => navigateTo('admin-orders')}>View All Orders →</button>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Items</th><th>Total (₹)</th><th>Status</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map(o => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 700 }}>#{o.id}</td>
                  <td>{o.date}</td>
                  <td>{o.shippingAddress?.fullName || 'Customer'}</td>
                  <td>{o.items.length} books</td>
                  <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>₹{o.total}</td>
                  <td><span className={`badge ${o.status === 'delivered' ? 'badge-stock' : 'badge-new'}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AdminManageBooks() {
  const { books, addBook, editBook, deleteBook } = useContext(BookContext);
  const { addToast } = useContext(ToastContext);

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBookId, setDeletingBookId] = useState(null);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-main)' }}>Book Catalog Inventory ({books.length})</h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage Hindi & English book listings in Indian Rupees (₹).</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => { setEditingBook(null); setShowFormModal(true); }}>
          <Icon name="Plus" size={20} /><span>Add New Book</span>
        </button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead><tr><th>Cover</th><th>Title</th><th>Author</th><th>Language</th><th>Category</th><th>Price (₹)</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            {books.map(b => (
              <tr key={b.id}>
                <td><img src={b.cover} alt={b.title} style={{ width: 40, height: 55, objectFit: 'cover', borderRadius: 4 }} /></td>
                <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>{b.title}</td>
                <td>{b.author}</td>
                <td><span className="badge badge-new" style={{ background: b.language === 'Hindi' ? 'var(--blue-800)' : 'var(--blue-600)' }}>{b.language}</span></td>
                <td><span className="badge badge-featured">{b.category}</span></td>
                <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>₹{b.discountPrice || b.price}</td>
                <td><span className={`badge ${b.stock > 5 ? 'badge-stock' : b.stock > 0 ? 'badge-low-stock' : 'badge-out-stock'}`}>{b.stock} units</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => { setEditingBook(b); setShowFormModal(true); }}><Icon name="Edit" size={14} /></button>
                    <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDeletingBookId(b.id)}><Icon name="Trash2" size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showFormModal && (
        <BookFormModal
          book={editingBook}
          onClose={() => setShowFormModal(false)}
          onSave={(savedBook) => {
            if (editingBook) {
              editBook(savedBook);
              addToast(`Updated book "${savedBook.title}"`, 'success');
            } else {
              addBook(savedBook);
              addToast(`Created new book "${savedBook.title}"!`, 'success');
            }
            setShowFormModal(false);
          }}
        />
      )}

      {deletingBookId && (
        <div className="modal-overlay" onClick={() => setDeletingBookId(null)}>
          <div className="modal-card" style={{ maxWidth: 450, textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <Icon name="Trash2" size={48} color="var(--danger)" />
            <h3 style={{ fontFamily: 'var(--font-serif)', marginTop: '1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Are you sure you want to delete this book?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>This action will permanently remove the book from BookVerse catalog.</p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-primary btn-sm" style={{ background: 'var(--danger)' }} onClick={() => { deleteBook(deletingBookId); addToast('Book removed from catalog', 'info'); setDeletingBookId(null); }}>Yes, Delete Book</button>
              <button className="btn btn-outline btn-sm" onClick={() => setDeletingBookId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BookFormModal({ book, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: book?.title || '',
    author: book?.author || '',
    price: book?.price || 250,
    discountPrice: book?.discountPrice || '',
    category: book?.category || 'Fiction',
    language: book?.language || 'Hindi',
    coverImage: book?.cover || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    stock: book?.stock !== undefined ? book.stock : 15,
    description: book?.description || ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.author.trim()) errs.author = 'Author name is required';
    if (!formData.price || Number(formData.price) <= 0) errs.price = 'Price in Indian Rupees (₹) must be greater than 0';
    if (!formData.language) errs.language = 'Language must be selected (Hindi or English)';
    if (!formData.description.trim()) errs.description = 'Description is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      id: book?.id || `b-${Date.now()}`,
      title: formData.title.trim(),
      author: formData.author.trim(),
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
      category: formData.category,
      language: formData.language,
      cover: formData.coverImage.trim() || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
      stock: Number(formData.stock),
      description: formData.description.trim(),
      rating: book?.rating || 4.8,
      reviewsCount: book?.reviewsCount || 0,
      isFeatured: book?.isFeatured || false,
      isNewArrival: book?.isNewArrival || true
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 700 }} onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}><Icon name="X" size={20} /></button>

        <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
          {book ? `Edit Book: ${book.title}` : 'Add New Book to BookVerse'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="admin-form-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem' }}>
            <div className="form-group">
              <label>Book Title *</label>
              <input type="text" className={`form-control ${errors.title ? 'is-invalid' : ''}`} value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Godaan or Atomic Habits" />
              {errors.title && <div className="error-hint">{errors.title}</div>}
            </div>

            <div className="form-group">
              <label>Author Name *</label>
              <input type="text" className={`form-control ${errors.author ? 'is-invalid' : ''}`} value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })} placeholder="e.g. Munshi Premchand" />
              {errors.author && <div className="error-hint">{errors.author}</div>}
            </div>
          </div>

          <div className="admin-form-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label>Language *</label>
              <select className={`form-control ${errors.language ? 'is-invalid' : ''}`} value={formData.language} onChange={e => setFormData({ ...formData, language: e.target.value })}>
                <option value="Hindi">Hindi</option>
                <option value="English">English</option>
              </select>
            </div>

            <div className="form-group">
              <label>Original Price (₹) *</label>
              <input type="number" className={`form-control ${errors.price ? 'is-invalid' : ''}`} value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
              {errors.price && <div className="error-hint">{errors.price}</div>}
            </div>

            <div className="form-group">
              <label>Discount Price (₹)</label>
              <input type="number" className="form-control" value={formData.discountPrice} onChange={e => setFormData({ ...formData, discountPrice: e.target.value })} placeholder="e.g. 250" />
            </div>

            <div className="form-group">
              <label>Stock Count *</label>
              <input type="number" className="form-control" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select className="form-control" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
              <option value="Fiction">Fiction</option>
              <option value="Poetry">Poetry</option>
              <option value="Self-Help">Self-Help</option>
              <option value="Mythology">Mythology</option>
            </select>
          </div>

          <div className="form-group">
            <label>Cover Image URL</label>
            <input type="text" className="form-control" value={formData.coverImage} onChange={e => setFormData({ ...formData, coverImage: e.target.value })} />
          </div>

          <div style={{ marginBottom: '1.2rem', padding: '1rem', background: 'var(--blue-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--blue-200)', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Live Image Preview:</div>
            <img src={formData.coverImage || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'} alt="Live Preview" style={{ width: 55, height: 75, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '2px solid var(--blue-600)' }} />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea className={`form-control ${errors.description ? 'is-invalid' : ''}`} rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
            {errors.description && <div className="error-hint">{errors.description}</div>}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>{book ? 'Save Book Changes' : 'Create Book Entry'}</button>
            <button type="button" className="btn btn-outline btn-lg" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminManageOrders() {
  const { orders, updateOrderStatus } = useContext(OrderContext);
  const { addToast } = useContext(ToastContext);

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Manage Customer Orders ({orders.length})</h2>
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead><tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Items</th><th>Total Amount (₹)</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td style={{ fontWeight: 700 }}>#{o.id}</td>
                <td>{o.date}</td>
                <td>{o.shippingAddress?.fullName || 'Customer'}</td>
                <td>{o.items.map(i => `${i.title} (x${i.quantity})`).join(', ')}</td>
                <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>₹{o.total}</td>
                <td><span className={`badge ${o.status === 'delivered' ? 'badge-stock' : 'badge-new'}`}>{o.status.toUpperCase()}</span></td>
                <td>
                  <select className="form-control" style={{ padding: '0.35rem 0.6rem', fontSize: '0.85rem' }} value={o.status} onChange={(e) => { updateOrderStatus(o.id, e.target.value); addToast(`Order updated to ${e.target.value.toUpperCase()}`, 'success'); }}>
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminManageUsers() {
  const { usersList, updateUserRoleState, currentUser } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>Registered Users ({usersList.length})</h2>
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th><th>Action</th></tr></thead>
          <tbody>
            {usersList.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight: 700 }}>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`badge ${u.role === 'admin' ? 'badge-featured' : 'badge-new'}`}>{u.role.toUpperCase()}</span></td>
                <td>{u.dateJoined || '2026-06-01'}</td>
                <td>
                  {u.email === currentUser?.email ? <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Current Admin</span> : (
                    <button className="btn btn-outline btn-sm" onClick={() => { const newRole = u.role === 'admin' ? 'customer' : 'admin'; updateUserRoleState(u.id, newRole); addToast(`Updated role to ${newRole.toUpperCase()}`, 'info'); }}>
                      {u.role === 'admin' ? 'Demote' : 'Promote'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Footer({ navigateTo }) {
  const { addToast } = useContext(ToastContext);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    addToast('Thank you for subscribing to BookVerse newsletter!', 'success');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <Icon name="BookOpen" size={26} color="var(--blue-500)" />
            <span>BookVerse</span>
          </div>
          <p className="footer-desc">
            Your online destination for classic Hindi literature, modern English bestsellers, and timeless poetry.
          </p>
        </div>

        <div>
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links-list">
            <li className="footer-link" onClick={() => navigateTo('home')}>Home</li>
            <li className="footer-link" onClick={() => navigateTo('books')}>Catalog</li>
            <li className="footer-link" onClick={() => navigateTo('wishlist')}>Wishlist</li>
            <li className="footer-link" onClick={() => navigateTo('cart')}>Cart</li>
            <li className="footer-link" onClick={() => navigateTo('auth')}>Sign In</li>
          </ul>
        </div>

        <div>
          <h4 className="footer-title">Support & Policies</h4>
          <ul className="footer-links-list">
            <li className="footer-link">Shipping Policies</li>
            <li className="footer-link">Returns & Cancellations</li>
            <li className="footer-link">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="footer-title">Newsletter</h4>
          <p className="footer-desc" style={{ marginBottom: '12px' }}>Subscribe for updates on classic edition releases.</p>
          <form onSubmit={handleSubscribe} className="footer-newsletter-form">
            <input
              type="email"
              placeholder="Enter your email..."
              className="form-control"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ whiteSpace: 'nowrap' }}>Join</button>
          </form>
        </div>
      </div>

      <div className="footer-copyright">
        © 2026 BookVerse. All rights reserved. Prices in Indian Rupees (₹).
      </div>
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
