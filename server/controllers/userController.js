const Document = require('../models/Document');
const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    const [users, documentStats] = await Promise.all([
      User.find().select('name email role createdAt').sort({ createdAt: -1 }).lean(),
      Document.aggregate([
        {
          $group: {
            _id: '$userId',
            totalDocuments: { $sum: 1 },
            lastUploadedAt: { $max: '$uploadedAt' },
          },
        },
      ]),
    ]);

    const statsByUserId = new Map(
      documentStats.map((entry) => [String(entry._id), entry]),
    );

    const enrichedUsers = users.map((user) => {
      const userStats = statsByUserId.get(String(user._id));

      return {
        ...user,
        totalDocuments: userStats?.totalDocuments || 0,
        lastUploadedAt: userStats?.lastUploadedAt || null,
      };
    });

    return res.status(200).json({
      success: true,
      count: enrichedUsers.length,
      users: enrichedUsers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to load users',
    });
  }
};
