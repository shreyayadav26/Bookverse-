import express from 'express';
import { getReviewsForBook, createReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:bookId', getReviewsForBook);
router.post('/', protect, createReview);

export default router;
