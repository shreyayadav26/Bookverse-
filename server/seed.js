import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';
import User from './models/User.js';
import Order from './models/Order.js';
import Review from './models/Review.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bookverse';

const booksData = [
  // Fiction/Classic (Hindi)
  {
    title: 'Godaan (गोदान)',
    author: 'Munshi Premchand',
    price: 250,
    category: 'Fiction',
    language: 'Hindi',
    description: 'Godaan (The Gift of a Cow) is a masterpiece of Hindi literature by Munshi Premchand. It revolves around the socio-economic conflict and hardships of the Indian peasantry.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    stock: 18,
    rating: 4.9,
    numReviews: 45
  },
  {
    title: 'Gaban (गबन)',
    author: 'Munshi Premchand',
    price: 220,
    category: 'Fiction',
    language: 'Hindi',
    description: 'Gaban tells the story of Ramanath, a charming but weak-willed young man who falls into debt trying to fulfill his wife Jalpa\'s obsession with jewelry.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    stock: 14,
    rating: 4.8,
    numReviews: 32
  },
  {
    title: 'Nirmala (निर्मला)',
    author: 'Munshi Premchand',
    price: 200,
    category: 'Fiction',
    language: 'Hindi',
    description: 'Nirmala addresses the social evils of dowry and mismatched marriages in early 20th-century India through the tragic story of young Nirmala.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
    stock: 16,
    rating: 4.75,
    numReviews: 20
  },
  {
    title: 'Sevasadan (सेवासदन)',
    author: 'Munshi Premchand',
    price: 230,
    category: 'Fiction',
    language: 'Hindi',
    description: 'Sevasadan portrays the life of Suman, an unhappy housewife who turns into a courtesan and later transforms her life through social work.',
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    stock: 12,
    rating: 4.7,
    numReviews: 15
  },
  {
    title: 'Karmabhoomi (कर्मभूमि)',
    author: 'Munshi Premchand',
    price: 240,
    category: 'Fiction',
    language: 'Hindi',
    description: 'Set in 1930s Uttar Pradesh, Karmabhoomi explores socio-political movements, peasant struggles, and untouchability in colonial India.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
    stock: 10,
    rating: 4.82,
    numReviews: 22
  },
  {
    title: 'Kafan (कफ़न)',
    author: 'Munshi Premchand',
    price: 190,
    category: 'Fiction',
    language: 'Hindi',
    description: 'A poignant collection of Premchand\'s famous short stories capturing the grim realities of rural poverty, human flaw, and social apathy.',
    coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80',
    stock: 25,
    rating: 4.89,
    numReviews: 50
  },

  // Poetry
  {
    title: 'Madhushala (मधुशाला)',
    author: 'Harivansh Rai Bachchan',
    price: 180,
    category: 'Poetry',
    language: 'Hindi',
    description: 'Madhushala (The Tavern) is a celebrated book of quatrains using wine and tavern as metaphors for human destiny.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80',
    stock: 25,
    rating: 4.95,
    numReviews: 60
  },
  {
    title: 'Kamayani (कामायनी)',
    author: 'Jaishankar Prasad',
    price: 220,
    category: 'Poetry',
    language: 'Hindi',
    description: 'Kamayani is an epic Hindi poem considered one of the greatest literary works of modern Chhayavadi Hindi literature.',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    rating: 4.88,
    numReviews: 28
  },
  {
    title: 'Gitanjali (गीतांजलि)',
    author: 'Rabindranath Tagore',
    price: 210,
    category: 'Poetry',
    language: 'Hindi',
    description: 'Nobel Prize-winning collection of spiritual and devotional song offerings translated into lyrical Hindi prose.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    stock: 20,
    rating: 4.91,
    numReviews: 42
  },

  // Self-Help / Business
  {
    title: 'Ikigai',
    author: 'Héctor García & Francesc Miralles',
    price: 399,
    category: 'Self-Help',
    language: 'English',
    description: 'The Japanese secret to a long and happy life. Discovering your ikigai—or reason for being—brings purpose, joy, and longevity.',
    coverImage: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80',
    stock: 30,
    rating: 4.92,
    numReviews: 85
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 499,
    category: 'Self-Help',
    language: 'English',
    description: 'A guide to building good habits and breaking bad ones. Practical strategies to form tiny habits that compound into extraordinary results.',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    stock: 40,
    rating: 4.95,
    numReviews: 110
  },
  {
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    price: 399,
    category: 'Self-Help',
    language: 'English',
    description: 'What the rich teach their kids about money that the poor and middle class do not! A classic guide to personal finance.',
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    stock: 35,
    rating: 4.85,
    numReviews: 95
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    price: 349,
    category: 'Self-Help',
    language: 'English',
    description: 'Timeless lessons on wealth, greed, and happiness doing well with money has a little to do with how smart you are and a lot to do with how you behave.',
    coverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    stock: 28,
    rating: 4.9,
    numReviews: 78
  },
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    price: 399,
    category: 'Self-Help',
    language: 'English',
    description: 'Rules for focused success in a distracted world. Deep work is the ability to focus without distraction on a demanding task.',
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80',
    stock: 22,
    rating: 4.83,
    numReviews: 44
  },

  // Fiction (English)
  {
    title: '1984',
    author: 'George Orwell',
    price: 349,
    category: 'Fiction',
    language: 'English',
    description: 'George Orwell\'s dystopian masterpiece about Big Brother, totalitarian surveillance, and the struggle for individual freedom.',
    coverImage: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=600&q=80',
    stock: 25,
    rating: 4.89,
    numReviews: 120
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 399,
    category: 'Fiction',
    language: 'English',
    description: 'Harper Lee\'s Pulitzer Prize-winning masterwork of honor and injustice in the Deep South through the eyes of young Scout Finch.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80',
    stock: 18,
    rating: 4.93,
    numReviews: 105
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 299,
    category: 'Fiction',
    language: 'English',
    description: 'A shepherd\'s journey to find his personal legend. Santiago travels to the Egyptian pyramids in search of a treasure.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    stock: 22,
    rating: 4.88,
    numReviews: 75
  },

  // Mythology / Fantasy
  {
    title: 'The Palace of Illusions',
    author: 'Chitra Banerjee Divakaruni',
    price: 350,
    category: 'Mythology',
    language: 'English',
    description: 'A reimagining of the world-famous Indian epic Mahabharata from Panchaali\'s (Draupadi\'s) point of view.',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    stock: 20,
    rating: 4.91,
    numReviews: 65
  },
  {
    title: 'Immortals of Meluha',
    author: 'Amish Tripathi',
    price: 299,
    category: 'Mythology',
    language: 'English',
    description: 'Book 1 of the Shiva Trilogy. 1900 BC. Shiva arrives in Meluha to fulfill an ancient prophecy.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
    stock: 30,
    rating: 4.87,
    numReviews: 88
  },
  {
    title: 'Ashwatthama (अश्वत्थामा)',
    author: 'Kamleshwar',
    price: 260,
    category: 'Mythology',
    language: 'Hindi',
    description: 'A profound psychological and mythological exploration of Ashwatthama\'s immortal curse following the Kurukshetra War.',
    coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80',
    stock: 14,
    rating: 4.79,
    numReviews: 22
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('[MongoDB] Connected successfully');

    await Book.deleteMany();
    await User.deleteMany();
    await Order.deleteMany();
    await Review.deleteMany();

    console.log('[Seed] Cleared existing Database collections');

    const adminUser = await User.create({
      name: 'BookVerse Admin',
      email: 'admin@bookverse.com',
      password: 'adminpassword123',
      role: 'admin'
    });

    const customerUser = await User.create({
      name: 'Shreyas Sharma',
      email: 'customer@bookverse.com',
      password: 'customerpassword123',
      role: 'customer'
    });

    console.log('[Seed] Created Admin and Customer users');

    const createdBooks = await Book.insertMany(booksData);
    console.log(`[Seed] Seeded ${createdBooks.length} Hindi & English books successfully across categories!`);

    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error]: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
