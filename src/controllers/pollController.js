import Poll from "../models/Poll.js";

// @desc    Get active poll
// @route   GET /api/polls/active
// @access  Public
export const getActivePoll = async (req, res) => {
  try {
    const poll = await Poll.findOne({ isActive: true, expiresAt: { $gt: new Date() } });

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "No active poll found",
      });
    }

    res.status(200).json({
      success: true,
      data: poll,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching active poll",
    });
  }
};

// @desc    Vote in a poll
// @route   POST /api/polls/:id/vote
// @access  Private
export const vote = async (req, res) => {
  try {
    const { optionId } = req.body;
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({
        success: false,
        message: "Poll not found",
      });
    }

    if (poll.expiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Poll has expired",
      });
    }

    // Check if user already voted
    if (poll.votedBy.includes(req.user._id)) {
      return res.status(400).json({
        success: false,
        message: "You have already voted in this poll",
      });
    }

    const option = poll.options.id(optionId);
    if (!option) {
      return res.status(400).json({
        success: false,
        message: "Invalid option",
      });
    }

    option.votes += 1;
    poll.totalVotes += 1;
    poll.votedBy.push(req.user._id);

    await poll.save();

    res.status(200).json({
      success: true,
      data: poll,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error submitting vote",
    });
  }
};

// @desc    Get poll history
// @route   GET /api/polls/history
// @access  Public
export const getPollHistory = async (req, res) => {
  try {
    const polls = await Poll.find({ expiresAt: { $lt: new Date() } }).sort("-expiresAt");

    res.status(200).json({
      success: true,
      data: polls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching poll history",
    });
  }
};

// @desc    Get poll stats
// @route   GET /api/polls/stats
// @access  Public
export const getPollStats = async (req, res) => {
  try {
    const polls = await Poll.find();
    
    const totalVotes = polls.reduce((acc, poll) => acc + poll.totalVotes, 0);
    const totalContributors = new Set(polls.flatMap(poll => poll.votedBy.map(id => id.toString()))).size;

    res.status(200).json({
      success: true,
      data: {
        participatedCount: totalVotes,
        reach: totalVotes * 1.5, // Mock multiplier for reach
        totalContributors: totalContributors,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching poll stats",
    });
  }
};
