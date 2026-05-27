import TaskApplication from "../models/TaskApplication.js";
import Task from "../models/Task.js";

// @desc    Submit task application
// @route   POST /api/task-applications
// @access  Private
export const submitApplication = async (req, res) => {
  try {
    const {
      task,
      availability,
      skills,
      experience,
      motivation,
      phone,
      emergencyContact,
    } = req.body;

    // Check if task exists
    const taskDoc = await Task.findById(task);
    if (!taskDoc) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Check if task is active
    if (taskDoc.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "This task is not accepting applications",
      });
    }

    // Check if spots are available
    if (taskDoc.spotsLeft <= 0) {
      return res.status(400).json({
        success: false,
        message: "No spots available for this task",
      });
    }

    // Check for existing application
    const existingApplication = await TaskApplication.findOne({
      user: req.user._id,
      task,
      status: { $in: ["pending", "approved"] },
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this task",
      });
    }

    // Create application
    const application = await TaskApplication.create({
      user: req.user._id,
      task,
      availability,
      skills,
      experience,
      motivation,
      phone,
      emergencyContact,
    });

    // Update task application count
    await Task.findByIdAndUpdate(task, {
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

// @desc    Get user's applications
// @route   GET /api/task-applications/my-applications
// @access  Private
export const getMyApplications = async (req, res) => {
  try {
    const applications = await TaskApplication.find({ user: req.user._id })
      .populate("task", "title location date duration points category")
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

// @desc    Get all applications (Admin)
// @route   GET /api/task-applications
// @access  Private/Admin
export const getAllApplications = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, task, search } = req.query;

    const query = {};

    if (status) query.status = status;
    if (task) query.task = task;
    if (search) {
      // Will need to populate user to search by name
    }

    const applications = await TaskApplication.find(query)
      .populate("user", "fullName email phone")
      .populate("task", "title location date")
      .sort({ submittedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await TaskApplication.countDocuments(query);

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
// @route   GET /api/task-applications/:id
// @access  Private
export const getApplication = async (req, res) => {
  try {
    const application = await TaskApplication.findById(req.params.id)
      .populate("user", "fullName email phone")
      .populate("task");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Check authorization (user can see own, admin can see all)
    if (
      application.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this application",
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

// @desc    Update application status
// @route   PATCH /api/task-applications/:id/status
// @access  Private/Admin
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    const application = await TaskApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const oldStatus = application.status;

    application.status = status;
    application.adminNotes = adminNotes;
    application.reviewedAt = Date.now();
    application.reviewedBy = req.user._id;

    await application.save();

    // Update task spots if status changed to approved
    if (status === "approved" && oldStatus !== "approved") {
      await Task.findByIdAndUpdate(application.task, {
        $inc: { spotsLeft: -1 },
      });
    }

    // Restore spot if status changed from approved to rejected/withdrawn
    if (
      (status === "rejected" || status === "withdrawn") &&
      oldStatus === "approved"
    ) {
      await Task.findByIdAndUpdate(application.task, {
        $inc: { spotsLeft: 1 },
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
// @route   DELETE /api/task-applications/:id
// @access  Private/Admin
export const deleteApplication = async (req, res) => {
  try {
    const application = await TaskApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Restore spot if application was approved
    if (application.status === "approved") {
      await Task.findByIdAndUpdate(application.task, {
        $inc: { spotsLeft: 1 },
      });
    }

    // Decrease application count
    await Task.findByIdAndUpdate(application.task, {
      $inc: { applicationCount: -1 },
    });

    await application.deleteOne();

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

// @desc    Get application statistics
// @route   GET /api/task-applications/admin/stats
// @access  Private/Admin
export const getApplicationStats = async (req, res) => {
  try {
    const stats = await TaskApplication.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = await TaskApplication.countDocuments();
    const pendingApplications = await TaskApplication.countDocuments({
      status: "pending",
    });
    const approvedApplications = await TaskApplication.countDocuments({
      status: "approved",
    });

    res.status(200).json({
      success: true,
      data: {
        totalApplications,
        pendingApplications,
        approvedApplications,
        statusBreakdown: stats,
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
