import express from 'express';
import { getAdminStats } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/admin/stats (Admin Only)
router.get('/stats', protect, admin, getAdminStats);

export default router;
