import Scheme from "../models/Scheme.js";

// @desc    Get all schemes with filters
// @route   GET /api/schemes
// @access  Public
export const getSchemes = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      type,
      status = "active",
      location,
    } = req.query;

    const query = { status };

    // Search
    if (search) {
      query.$text = { $search: search };
    }

    // Filters
    if (category) query.category = category;
    if (type) query.type = type;
    if (location) query.location = new RegExp(location, "i");

    const schemes = await Scheme.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select("-__v");

    const count = await Scheme.countDocuments(query);

    res.status(200).json({
      success: true,
      count: schemes.length,
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: schemes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching schemes",
      error: error.message,
    });
  }
};

// @desc    Get single scheme
// @route   GET /api/schemes/:id
// @access  Public
export const getScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    res.status(200).json({
      success: true,
      data: scheme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching scheme",
      error: error.message,
    });
  }
};

// @desc    Create new scheme (Admin only)
// @route   POST /api/schemes
// @access  Private/Admin
export const createScheme = async (req, res) => {
  try {
    req.body.createdBy = req.user._id;

    const scheme = await Scheme.create(req.body);

    res.status(201).json({
      success: true,
      data: scheme,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating scheme",
      error: error.message,
    });
  }
};

// @desc    Update scheme (Admin only)
// @route   PUT /api/schemes/:id
// @access  Private/Admin
export const updateScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    res.status(200).json({
      success: true,
      data: scheme,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating scheme",
      error: error.message,
    });
  }
};

// @desc    Delete scheme (Admin only)
// @route   DELETE /api/schemes/:id
// @access  Private/Admin
export const deleteScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndDelete(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scheme deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting scheme",
      error: error.message,
    });
  }
};

// @desc    Get scheme statistics (Admin only)
// @route   GET /api/schemes/stats
// @access  Private/Admin
export const getSchemeStats = async (req, res) => {
  try {
    const stats = await Scheme.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const categoryStats = await Scheme.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = await Scheme.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$applicationCount" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        statusStats: stats,
        categoryStats,
        totalApplications: totalApplications[0]?.total || 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching statistics",
      error: error.message,
    });
  }
};

// @desc    Get recommended schemes for current user
// @route   GET /api/schemes/recommended
// @access  Private
export const getRecommendedSchemes = async (req, res) => {
  try {
    // In a real app, match user skills, location, and census data with scheme requirements
    // For now, return active schemes with priority to those matching user location
    const user = await req.user; // Assuming protect middleware adds user
    
    const schemes = await Scheme.find({ status: "active" })
      .limit(6)
      .sort("-applicationCount");

    res.status(200).json({
      success: true,
      data: schemes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching recommended schemes",
      error: error.message,
    });
  }
};
