import DigitalTwin from "../models/DigitalTwin.js";
import User from "../models/User.js";

// @desc    Submit assessment responses
// @route   POST /api/digital-twin/assessment
// @access  Private
export const submitAssessment = async (req, res) => {
  try {
    const { responses } = req.body;

    // Mock analysis logic
    const personalityTypes = ["The Visionary", "The Architect", "The Guardian", "The Catalyst"];
    const personalityType = personalityTypes[Math.floor(Math.random() * personalityTypes.length)];
    
    const traits = [
      { label: "Strategic Thinking", value: Math.floor(Math.random() * 40) + 60 },
      { label: "Empathy", value: Math.floor(Math.random() * 40) + 60 },
      { label: "Execution", value: Math.floor(Math.random() * 40) + 60 },
      { label: "Innovation", value: Math.floor(Math.random() * 40) + 60 },
    ];

    const tips = [
      "Focus on leveraging your strategic mindset in community projects.",
      "Consider roles that require high empathy and direct communication.",
      "Automate repetitive tasks to stay focused on innovation.",
    ];

    let assessment = await DigitalTwin.findOne({ userId: req.user._id });

    if (assessment) {
      assessment.responses = responses;
      assessment.personalityType = personalityType;
      assessment.traits = traits;
      assessment.tips = tips;
      await assessment.save();
    } else {
      assessment = await DigitalTwin.create({
        userId: req.user._id,
        responses,
        personalityType,
        traits,
        tips,
      });
    }

    res.status(200).json({
      success: true,
      data: assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error submitting assessment",
    });
  }
};

// @desc    Get assessment results
// @route   GET /api/digital-twin/results
// @access  Private
export const getResults = async (req, res) => {
  try {
    const assessment = await DigitalTwin.findOne({ userId: req.user._id });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "No assessment results found",
      });
    }

    res.status(200).json({
      success: true,
      data: assessment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching results",
    });
  }
};

// @desc    Get compatible member matches
// @route   GET /api/digital-twin/matches
// @access  Private
export const getMatches = async (req, res) => {
  try {
    const myAssessment = await DigitalTwin.findOne({ userId: req.user._id });

    if (!myAssessment) {
      return res.status(400).json({
        success: false,
        message: "Please complete your assessment first",
      });
    }

    // Find other assessments (excluding current user)
    const otherAssessments = await DigitalTwin.find({ userId: { $ne: req.user._id } })
      .populate("userId", "fullName location")
      .limit(5);

    const matches = otherAssessments.map(other => {
      // Mock match score logic
      const score = Math.floor(Math.random() * 20) + 75;
      const commonTraits = ["Innovation", "Strategic Thinking"].slice(0, Math.floor(Math.random() * 2) + 1);

      return {
        name: other.userId.fullName,
        district: other.userId.location,
        matchScore: score,
        commonTraits: commonTraits,
        personality: other.personalityType,
        bio: `Passionate about ${other.personalityType.toLowerCase()} and community impact.`,
      };
    });

    res.status(200).json({
      success: true,
      data: matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching matches",
    });
  }
};
