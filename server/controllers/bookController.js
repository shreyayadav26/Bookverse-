import Book from '../models/Book.js';

// @desc    Get all books with optional filtering (language, category, search) and sorting
// @route   GET /api/books
// @access  Public
export const getBooks = async (req, res, next) => {
  try {
    const { language, category, search, sort } = req.query;

    const queryFilter = {};

    if (language) {
      queryFilter.language = language;
    }

    if (category && category !== 'all') {
      queryFilter.category = { $regex: category, $options: 'i' };
    }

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
    if (sort === 'title') sortOptions = { title: 1 };

    const books = await Book.find(queryFilter).sort(sortOptions);

    res.json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
export const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error('Book not found');
    }

    res.json({
      success: true,
      data: book
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new book entry
// @route   POST /api/books
// @access  Private / Admin
export const createBook = async (req, res, next) => {
  try {
    const { title, author, price, category, language, description, coverImage, stock } = req.body;

    // Validate required fields
    if (!title || !title.trim()) {
      res.status(400);
      throw new Error('Missing required field: title is required');
    }
    if (!author || !author.trim()) {
      res.status(400);
      throw new Error('Missing required field: author is required');
    }
    if (price === undefined || price === null || Number(price) <= 0) {
      res.status(400);
      throw new Error('Missing required field: price in Indian Rupees (₹) must be a positive number');
    }
    if (!language || !['Hindi', 'English'].includes(language)) {
      res.status(400);
      throw new Error('Missing required field: language must be specified as either Hindi or English');
    }

    const book = await Book.create({
      title: title.trim(),
      author: author.trim(),
      price: Number(price),
      category: category || 'General',
      language,
      description: description || '',
      coverImage: coverImage || '/images/books/default-cover.jpg',
      stock: stock !== undefined ? Number(stock) : 10
    });

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: book
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing book (accepts partial updates)
// @route   PUT /api/books/:id
// @access  Private / Admin
export const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error('Book not found with the specified ID');
    }

    // Apply partial updates from request body
    const fieldsToUpdate = ['title', 'author', 'price', 'category', 'language', 'description', 'coverImage', 'stock', 'rating'];
    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        book[field] = req.body[field];
      }
    });

    const updatedBook = await book.save();

    res.json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove a book with existence check
// @route   DELETE /api/books/:id
// @access  Private / Admin
export const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      res.status(404);
      throw new Error('Book not found with the specified ID');
    }

    await book.deleteOne();

    res.json({
      success: true,
      message: `Book "${book.title}" removed successfully`
    });
  } catch (error) {
    next(error);
  }
};
