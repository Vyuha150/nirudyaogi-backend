import SkillCensus from "../models/SkillCensus.js";

// @desc    Submit skill census form
// @route   POST /api/skill-census
// @access  Private
export const submitSkillCensus = async (req, res) => {
  try {
    const censusData = {
      user: req.user._id,
      ...req.body,
      completedAt: new Date(),
    };

    // Check if user already has a submission
    const existing = await SkillCensus.findOne({ user: req.user._id });

    if (existing) {
      // Update existing submission
      const updated = await SkillCensus.findOneAndUpdate(
        { user: req.user._id },
        censusData,
        { new: true, runValidators: true }
      );

      return res.status(200).json({
        success: true,
        message: "Skill census updated successfully",
        data: updated,
      });
    }

    // Create new submission
    const skillCensus = await SkillCensus.create(censusData);

    res.status(201).json({
      success: true,
      message: "Skill census submitted successfully",
      data: skillCensus,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to submit skill census",
      error: error.message,
    });
  }
};

// @desc    Get user's skill census
// @route   GET /api/skill-census/my-census
// @access  Private
export const getMyCensus = async (req, res) => {
  try {
    const census = await SkillCensus.findOne({ user: req.user._id }).populate(
      "user",
      "fullName email phone"
    );

    if (!census) {
      return res.status(404).json({
        success: false,
        message: "No skill census found",
      });
    }

    res.status(200).json({
      success: true,
      data: census,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch skill census",
      error: error.message,
    });
  }
};

// @desc    Get all skill census submissions (Admin only)
// @route   GET /api/skill-census
// @access  Private/Admin
export const getAllCensus = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const status = req.query.status;
    const district = req.query.district;

    const skip = (page - 1) * limit;

    // Build query
    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } },
      ];
    }

    if (status) {
      query.status = status;
    }

    if (district) {
      query.district = district;
    }

    const censusData = await SkillCensus.find(query)
      .populate("user", "fullName email phone")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await SkillCensus.countDocuments(query);

    res.status(200).json({
      success: true,
      count: censusData.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: censusData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch skill census data",
      error: error.message,
    });
  }
};

// @desc    Get single skill census by ID (Admin only)
// @route   GET /api/skill-census/:id
// @access  Private/Admin
export const getCensusById = async (req, res) => {
  try {
    const census = await SkillCensus.findById(req.params.id).populate(
      "user",
      "fullName email phone location"
    );

    if (!census) {
      return res.status(404).json({
        success: false,
        message: "Skill census not found",
      });
    }

    res.status(200).json({
      success: true,
      data: census,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch skill census",
      error: error.message,
    });
  }
};

// @desc    Update skill census status (Admin only)
// @route   PATCH /api/skill-census/:id/status
// @access  Private/Admin
export const updateCensusStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["draft", "submitted", "verified", "matched"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const census = await SkillCensus.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!census) {
      return res.status(404).json({
        success: false,
        message: "Skill census not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: census,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
      error: error.message,
    });
  }
};

// @desc    Delete skill census (Admin only)
// @route   DELETE /api/skill-census/:id
// @access  Private/Admin
export const deleteCensus = async (req, res) => {
  try {
    const census = await SkillCensus.findById(req.params.id);

    if (!census) {
      return res.status(404).json({
        success: false,
        message: "Skill census not found",
      });
    }

    await census.deleteOne();

    res.status(200).json({
      success: true,
      message: "Skill census deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete skill census",
      error: error.message,
    });
  }
};

// @desc    Get census statistics (Admin only)
// @route   GET /api/skill-census/stats
// @access  Private/Admin
export const getCensusStats = async (req, res) => {
  try {
    const total = await SkillCensus.countDocuments();
    const byStatus = await SkillCensus.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const byDistrict = await SkillCensus.aggregate([
      { $group: { _id: "$district", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        byStatus,
        byDistrict,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch statistics",
      error: error.message,
    });
  }
};
