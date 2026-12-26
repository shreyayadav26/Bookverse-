import Review from '../models/Review.js';
import Book from '../models/Book.js';

// @desc    Get all reviews for a specific book
// @route   GET /api/reviews/:bookId
// @access  Public
export const getReviewsForBook = async (req, res, next) => {
  try {
    const { bookId } = req.params;

    const reviews = await Review.find({ book: bookId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a review for a book
// @route   POST /api/reviews
// @access  Private (Authenticated User)
export const createReview = async (req, res, next) => {
  try {
    const { bookId, rating, comment } = req.body;

    const book = await Book.findById(bookId);

    if (!book) {
      res.status(404);
      throw new Error('Book not found');
    }

    // Check if user already reviewed this book
    const alreadyReviewed = await Review.findOne({
      book: bookId,
      user: req.user._id
    });

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('You have already submitted a review for this book');
    }

    const review = await Review.create({
      user: req.user._id,
      book: bookId,
      rating: Number(rating),
      comment
    });

    // Recalculate book average rating & numReviews
    const allBookReviews = await Review.find({ book: bookId });
    book.numReviews = allBookReviews.length;
    book.rating = (
      allBookReviews.reduce((acc, item) => item.rating + acc, 0) / allBookReviews.length
    ).toFixed(1);

    await book.save();

    const populatedReview = await Review.findById(review._id).populate('user', 'name');

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: populatedReview
    });
  } catch (error) {
    next(error);
  }
};
