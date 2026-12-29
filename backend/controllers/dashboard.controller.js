const Item = require('../models/Item');

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalReturned,
      recentReports,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.find().sort({ createdAt: -1 }).limit(5),
    ]);

    return res.status(200).json({
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalReturned,
      recentReports,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Server error while fetching dashboard statistics',
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
