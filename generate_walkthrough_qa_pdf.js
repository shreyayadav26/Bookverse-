const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>BookVerse — End-to-End Purchase Walkthrough & Architecture Guide</title>
  <style>
    @page {
      size: A4 portrait;
      margin-top: 2.5cm;
      margin-bottom: 2.5cm;
      margin-left: 2.5cm;
      margin-right: 2.5cm;
    }

    body {
      font-family: "Times New Roman", Times, serif;
      font-size: 11pt;
      line-height: 1.2;
      color: #111111;
      background: #ffffff;
      margin: 0;
      padding: 0;
      text-align: justify;
    }

    .header-box {
      text-align: center;
      border-bottom: 2pt solid #2c3e50;
      padding-bottom: 12px;
      margin-bottom: 20px;
    }

    h1.main-title {
      font-size: 16pt;
      font-weight: bold;
      color: #1a252f;
      margin: 0 0 6px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .subtitle {
      font-size: 11pt;
      color: #444444;
      margin: 0;
    }

    h2.section-heading {
      font-size: 13pt;
      font-weight: bold;
      color: #2c3e50;
      border-bottom: 1pt solid #bdc3c7;
      padding-bottom: 4px;
      margin-top: 18px;
      margin-bottom: 10px;
      page-break-after: avoid;
    }

    h3.sub-heading {
      font-size: 11.5pt;
      font-weight: bold;
      color: #34495e;
      margin-top: 12px;
      margin-bottom: 6px;
      page-break-after: avoid;
    }

    p {
      margin-top: 0;
      margin-bottom: 8px;
    }

    ul, ol {
      margin-top: 4px;
      margin-bottom: 10px;
      padding-left: 22px;
    }

    li {
      margin-bottom: 4px;
    }

    .step-card {
      background-color: #f8f9fa;
      border-left: 3pt solid #2980b9;
      padding: 10px 14px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }

    .step-title {
      font-weight: bold;
      font-size: 11.5pt;
      color: #1a252f;
      margin-bottom: 4px;
    }

    pre {
      background-color: #f4f6f7;
      border: 1pt solid #dcdfe6;
      border-radius: 4px;
      padding: 10px;
      font-family: "Courier New", Courier, monospace;
      font-size: 9pt;
      line-height: 1.15;
      white-space: pre-wrap;
      word-wrap: break-word;
      margin-top: 6px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }

    code {
      font-family: "Courier New", Courier, monospace;
      font-size: 9.5pt;
      background-color: #f0f3f4;
      padding: 1px 4px;
      border-radius: 3px;
    }

    .file-badge {
      display: inline-block;
      background-color: #2c3e50;
      color: #ffffff;
      font-size: 9pt;
      font-family: monospace;
      padding: 3px 8px;
      border-radius: 3px;
      margin-bottom: 6px;
    }

    .page-break {
      page-break-before: always;
      break-before: page;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header-box">
    <h1 class="main-title">Online Book Management System</h1>
    <p class="subtitle">End-to-End User Purchase Walkthrough &amp; Source Code Architecture Guide</p>
  </div>

  <!-- SECTION 1: WALKTHROUGH -->
  <h2 class="section-heading">1. User Purchase Walkthrough (Start to Finish)</h2>
  <p>
    This section details the operational journey of a customer purchasing a book on the BookVerse platform, from initial catalog discovery to order fulfillment:
  </p>

  <div class="step-card">
    <div class="step-title">Step 1: Catalog Discovery &amp; Multi-Criteria Search</div>
    <p>
      The customer accesses the responsive Single Page Application storefront. They can filter books by category (<em>Fiction, Poetry, Self-Help, Mythology</em>), language (<em>Hindi vs. English</em>), or search titles and authors directly via the real-time debounced search bar.
    </p>
  </div>

  <div class="step-card">
    <div class="step-title">Step 2: Book Inspection &amp; Micro-Interaction Cart Addition</div>
    <p>
      Clicking a book opens the detail modal displaying cover art, author bio, star ratings, and inventory stock count. Clicking <strong>"Add to Cart"</strong> triggers an immediate visual feedback state (1.5s debounced green confirmation) and updates the persistent navbar cart badge counter.
    </p>
  </div>

  <div class="step-card">
    <div class="step-title">Step 3: Cart Review &amp; Order Pricing Calculation</div>
    <p>
      The customer reviews their selected items in the Cart drawer. The system dynamically computes the item subtotal, applicable discounts, tax breakdown, and shipping fee (free delivery applied for orders above ₹499).
    </p>
  </div>

  <div class="step-card">
    <div class="step-title">Step 4: Secure Checkout &amp; Shipping Details</div>
    <p>
      The customer proceeds to checkout, entering their delivery address, city, state, and pin code. They select a payment method (Cash on Delivery, UPI/QR, or Credit/Debit Card) and submit the order form.
    </p>
  </div>

  <div class="step-card">
    <div class="step-title">Step 5: Order Confirmation &amp; Receipt Generation</div>
    <p>
      A unique Order ID (e.g., <code>#ORD-98217</code>) is generated. An interactive order confirmation screen presents an itemized invoice receipt and estimated delivery timeframe (2–4 business days).
    </p>
  </div>

  <div class="step-card">
    <div class="step-title">Step 6: Live Order Tracking &amp; Administrative Fulfillment</div>
    <p>
      The user monitors order status (<em>Pending → Shipped → Delivered</em>) from their personal profile dashboard. Store administrators manage and update order statuses in real-time within the Admin Panel.
    </p>
  </div>

  <!-- SECTION 2: CODE ARCHITECTURE & Q&A -->
  <div class="page-break"></div>
  <h2 class="section-heading">2. System Code Architecture &amp; Key Components</h2>

  <h3 class="sub-heading">2.1 Frontend Book Display &amp; Filtering Component</h3>
  <div class="file-badge">File: app.js (Component: BookCatalog)</div>
  <p>
    The client-side React component responsible for filtering catalog entries by language, category, search keywords, and price ceiling:
  </p>
<pre>function BookCatalog({ navigateTo }) {
  const { books, categories } = useContext(BookContext);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredBooks = useMemo(() => {
    return books.filter(b => {
      const matchCat = selectedCategory === 'all' || b.category === selectedCategory;
      const matchLang = selectedLanguage === 'all' || b.language === selectedLanguage;
      const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = b.price <= maxPrice;
      return matchCat && matchLang && matchSearch && matchPrice;
    });
  }, [books, selectedCategory, selectedLanguage, searchQuery, maxPrice]);

  return (
    &lt;div className="catalog-grid"&gt;
      {filteredBooks.map(book => (
        &lt;BookCard key={book.id} book={book} /&gt;
      ))}
    &lt;/div&gt;
  );
}</pre>

  <h3 class="sub-heading">2.2 Express Backend Book API Routes</h3>
  <div class="file-badge">File: server/routes/bookRoutes.js</div>
  <p>
    Defines RESTful HTTP endpoints for fetching public book data and executing admin CRUD operations:
  </p>
<pre>import express from 'express';
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from '../controllers/bookController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Storefront Routes
router.get('/', getBooks);
router.get('/:id', getBookById);

// Protected Admin CRUD Routes
router.post('/', protect, admin, createBook);
router.put('/:id', protect, admin, updateBook);
router.delete('/:id', protect, admin, deleteBook);

export default router;</pre>

  <div class="page-break"></div>
  <h3 class="sub-heading">2.3 MongoDB Mongoose Book Model</h3>
  <div class="file-badge">File: server/models/Book.js</div>
  <p>
    Schema definition representing book entities, data validation, prices in Indian Rupees (₹), and bilingual language designations:
  </p>
<pre>import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: null },
    category: { type: String, required: true, trim: true },
    language: { type: String, enum: ['Hindi', 'English'], required: true },
    description: { type: String, required: true },
    coverImage: { type: String, default: '/images/books/default-cover.jpg' },
    stock: { type: Number, required: true, default: 10, min: 0 },
    rating: { type: Number, default: 4.8 },
    numReviews: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const Book = mongoose.model('Book', bookSchema);
export default Book;</pre>

  <h3 class="sub-heading">2.4 Backend Controller Implementation</h3>
  <div class="file-badge">File: server/controllers/bookController.js</div>
  <p>
    Complete controller logic managing database queries, regex searches, and admin creation/update operations:
  </p>
<pre>import Book from '../models/Book.js';

// Get all books with filtering and sorting
export const getBooks = async (req, res, next) => {
  try {
    const { language, category, search, sort } = req.query;
    const queryFilter = {};

    if (language) queryFilter.language = language;
    if (category && category !== 'all') queryFilter.category = { $regex: category, $options: 'i' };
    if (search) {
      queryFilter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'price-asc') sortOptions = { price: 1 };
    if (sort === 'price-desc') sortOptions = { price: -1 };
    if (sort === 'rating') sortOptions = { rating: -1 };

    const books = await Book.find(queryFilter).sort(sortOptions);
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    next(error);
  }
};

// Create new book entry (Admin Only)
export const createBook = async (req, res, next) => {
  try {
    const { title, author, price, category, language, description, coverImage, stock } = req.body;
    const book = await Book.create({ title, author, price, category, language, description, coverImage, stock });
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};</pre>

</body>
</html>
`;

const htmlPath = path.resolve(__dirname, 'walkthrough_and_qa.html');
const pdfPath = path.resolve(__dirname, 'BookVerse_Walkthrough_and_QA_Guide.pdf');

fs.writeFileSync(htmlPath, htmlContent, 'utf8');

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
];

let browserExe = edgePaths.find(p => fs.existsSync(p));

if (browserExe) {
  const cmd = `"${browserExe}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${htmlPath}"`;
  execSync(cmd);
  if (fs.existsSync(pdfPath)) {
    const stats = fs.statSync(pdfPath);
    console.log(`SUCCESS: PDF generated at ${pdfPath} (${stats.size} bytes)`);
    
    const brainPdfPath = 'C:/Users/shrey/.gemini/antigravity/brain/69ca977f-0607-4fd1-8bb3-9c90dc3497bd/BookVerse_Walkthrough_and_QA_Guide.pdf';
    fs.copyFileSync(pdfPath, brainPdfPath);
    console.log('Copied PDF to brain artifacts directory successfully!');
  }
}
