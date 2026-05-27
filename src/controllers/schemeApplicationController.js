import SchemeApplication from "../models/SchemeApplication.js";
import Scheme from "../models/Scheme.js";

// @desc    Submit scheme application
// @route   POST /api/scheme-applications
// @access  Private
export const submitApplication = async (req, res) => {
  try {
    // Check if scheme exists
    const scheme = await Scheme.findById(req.body.scheme);
    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    // Check if user already applied
    const existingApplication = await SchemeApplication.findOne({
      user: req.user._id,
      scheme: req.body.scheme,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this scheme",
      });
    }

    // Create application
    const application = await SchemeApplication.create({
      ...req.body,
      user: req.user._id,
    });

    // Increment application count
    await Scheme.findByIdAndUpdate(req.body.scheme, {
      $inc: { applicationCount: 1 },
    });

    res.status(201).json({
      success: true,
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error submitting application",
      error: error.message,
    });
  }
};

// @desc    Check eligibility
// @route   POST /api/scheme-applications/check-eligibility
// @access  Public
export const checkEligibility = async (req, res) => {
  try {
    const { schemeId, userDetails } = req.body;

    const scheme = await Scheme.findById(schemeId);
    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    const eligibility = scheme.eligibility;
    const details = [];
    let score = 0;
    let totalChecks = 0;

    // Check age
    if (eligibility.ageMin || eligibility.ageMax) {
      totalChecks++;
      const age = parseInt(userDetails.age);
      const ageMet =
        (!eligibility.ageMin || age >= eligibility.ageMin) &&
        (!eligibility.ageMax || age <= eligibility.ageMax);
      if (ageMet) score++;
      details.push({
        requirement: "Age",
        met: ageMet,
        userValue: userDetails.age,
      });
    }

    // Check income
    if (eligibility.income && eligibility.income !== "any") {
      totalChecks++;
      const incomeMet =
        userDetails.income === eligibility.income ||
        (eligibility.income === "below-1l" &&
          ["below-1l", "1l-2.5l"].includes(userDetails.income));
      if (incomeMet) score++;
      details.push({
        requirement: "Income",
        met: incomeMet,
        userValue: userDetails.income,
      });
    }

    // Check education
    if (
      eligibility.education &&
      eligibility.education.length > 0 &&
      !eligibility.education.includes("any")
    ) {
      totalChecks++;
      const educationMet = eligibility.education.includes(
        userDetails.education
      );
      if (educationMet) score++;
      details.push({
        requirement: "Education",
        met: educationMet,
        userValue: userDetails.education,
      });
    }

    // Check employment status
    if (
      eligibility.employmentStatus &&
      eligibility.employmentStatus.length > 0 &&
      !eligibility.employmentStatus.includes("any")
    ) {
      totalChecks++;
      const employmentMet = eligibility.employmentStatus.includes(
        userDetails.employmentStatus
      );
      if (employmentMet) score++;
      details.push({
        requirement: "Employment Status",
        met: employmentMet,
        userValue: userDetails.employmentStatus,
      });
    }

    // Check location
    if (
      eligibility.location &&
      eligibility.location.districts &&
      eligibility.location.districts.length > 0
    ) {
      totalChecks++;
      const locationMet = eligibility.location.districts.includes(
        userDetails.district
      );
      if (locationMet) score++;
      details.push({
        requirement: "Location",
        met: locationMet,
        userValue: userDetails.district,
      });
    }

    const eligible = totalChecks > 0 ? score === totalChecks : true;

    res.status(200).json({
      success: true,
      data: {
        eligible,
        score,
        totalChecks,
        details,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error checking eligibility",
      error: error.message,
    });
  }
};

// @desc    Get user's applications
// @route   GET /api/scheme-applications/my-applications
// @access  Private
export const getMyApplications = async (req, res) => {
  try {
    const applications = await SchemeApplication.find({ user: req.user._id })
      .populate("scheme", "title type category benefits deadline")
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching applications",
      error: error.message,
    });
  }
};

// @desc    Get all applications (Admin only)
// @route   GET /api/scheme-applications
// @access  Private/Admin
export const getAllApplications = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, scheme, search } = req.query;

    const query = {};

    if (status) query.status = status;
    if (scheme) query.scheme = scheme;
    if (search) {
      query["personalDetails.fullName"] = new RegExp(search, "i");
    }

    const applications = await SchemeApplication.find(query)
      .populate("user", "fullName email phone")
      .populate("scheme", "title type category")
      .sort({ submittedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await SchemeApplication.countDocuments(query);

    res.status(200).json({
      success: true,
      count: applications.length,
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching applications",
      error: error.message,
    });
  }
};

// @desc    Get application by ID
// @route   GET /api/scheme-applications/:id
// @access  Private
export const getApplication = async (req, res) => {
  try {
    const application = await SchemeApplication.findById(req.params.id)
      .populate("user", "fullName email phone")
      .populate("scheme");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Check if user owns this application or is admin
    if (
      application.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this application",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching application",
      error: error.message,
    });
  }
};

// @desc    Update application status (Admin only)
// @route   PATCH /api/scheme-applications/:id/status
// @access  Private/Admin
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    const application = await SchemeApplication.findByIdAndUpdate(
      req.params.id,
      {
        status,
        adminNotes,
        reviewedBy: req.user._id,
        reviewedAt: Date.now(),
      },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating application status",
      error: error.message,
    });
  }
};

// @desc    Delete application
// @route   DELETE /api/scheme-applications/:id
// @access  Private/Admin
export const deleteApplication = async (req, res) => {
  try {
    const application = await SchemeApplication.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting application",
      error: error.message,
    });
  }
};

// @desc    Get application statistics (Admin only)
// @route   GET /api/scheme-applications/stats
// @access  Private/Admin
export const getApplicationStats = async (req, res) => {
  try {
    const stats = await SchemeApplication.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching statistics",
      error: error.message,
    });
  }
};
