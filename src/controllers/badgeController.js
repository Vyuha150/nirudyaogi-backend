import Badge from "../models/Badge.js";
import User from "../models/User.js";

// @desc    Get all available badges
// @route   GET /api/badges
// @access  Public
export const getAllBadges = async (req, res) => {
  try {
    const badges = await Badge.find();
    res.status(200).json({
      success: true,
      data: badges,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching badges",
    });
  }
};

// @desc    Get current user's badges
// @route   GET /api/badges/my-badges
// @access  Private
export const getMyBadges = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json({
      success: true,
      data: user.badges,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching your badges",
    });
  }
};

// @desc    Get leaderboard
// @route   GET /api/badges/leaderboard
// @access  Public
export const getLeaderboard = async (req, res) => {
  try {
    const { district, limit = 10 } = req.query;
    let query = {};

    if (district) {
      query.location = { $regex: district, $options: "i" };
    }

    const leaderboard = await User.find(query)
      .sort("-points")
      .limit(parseInt(limit))
      .select("fullName location points badges");

    res.status(200).json({
      success: true,
      data: leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching leaderboard",
    });
  }
};
