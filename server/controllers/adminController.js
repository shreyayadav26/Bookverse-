import Book from '../models/Book.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

// @desc    Get Admin Dashboard Overview Statistics
// @route   GET /api/admin/stats
// @access  Private / Admin
export const getAdminStats = async (req, res, next) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();

    // Calculate total revenue from non-cancelled orders
    const revenueData = await Order.aggregate([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    // Get recent 5 orders for dashboard summary
    const recentOrders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get low stock alert count (stock <= 5)
    const lowStockCount = await Book.countDocuments({ stock: { $lte: 5 } });

    // Category breakdown for Bar Chart
    const categoryAggregation = await Book.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    const booksByCategory = {};
    categoryAggregation.forEach(item => {
      booksByCategory[item._id] = item.count;
    });

    // Order status breakdown for Pie Chart
    const statusAggregation = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const orderStatusBreakdown = { pending: 0, shipped: 0, delivered: 0, cancelled: 0 };
    statusAggregation.forEach(item => {
      orderStatusBreakdown[item._id] = item.count;
    });

    res.json({
      success: true,
      data: {
        totalBooks,
        totalOrders,
        totalUsers,
        totalRevenue: Math.round(totalRevenue),
        lowStockCount,
        recentOrders,
        booksByCategory,
        orderStatusBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};
