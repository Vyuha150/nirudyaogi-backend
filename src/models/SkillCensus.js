import mongoose from "mongoose";

const skillCensusSchema = new mongoose.Schema(
  {
    // User reference
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Step 1: Identity & Context
    fullName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: String,
    dateOfBirth: Date,
    gender: String,
    isDisabled: Boolean,
    pincode: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    mandal: {
      type: String,
      required: true,
    },
    languages: [String],
    education: {
      type: String,
      required: true,
    },
    yearOfGraduation: Number,
    instituteName: String,
    currentEmploymentStatus: {
      type: String,
      required: true,
    },
    journey: String,

    // Step 2: Employment Goals
    lookingFor: [String],
    willingToRelocate: String,
    openToRemote: String,
    hoursAvailable: String,
    startTimeline: String,
    expectedSalary: Number,

    // Step 3: Skills Inventory
    hardSkills: [String],
    otherSkills: String,
    softSkills: {
      communicationEnglish: Number,
      communicationTelugu: Number,
      teamwork: Number,
      problemSolving: Number,
      timeManagement: Number,
      customerHandling: Number,
    },
    digitalReadiness: {
      deviceAccess: String,
      internetReliability: String,
      toolsCanUse: [String],
    },

    // Step 4: Training Interests
    trainingDomains: [String],
    preferredTrainingMode: String,
    preferredSchedule: String,
    trainingLanguage: String,
    trainingBudget: String,
    dreamCourse: String,

    // Step 5: Entrepreneurship
    entrepreneurshipStage: String,
    businessSector: String,
    capitalNeeded: String,
    mentorSupport: [String],
    businessIdea: String,

    // Step 6: Barriers & Support
    barriers: [String],
    supportNeeded: [String],
    immediateHelp: String,

    // Step 7: Volunteering
    volunteerInterests: [String],
    volunteerHours: String,
    volunteerRadius: String,

    // Step 8: Consent
    consents: {
      dataMatching: Boolean,
      anonymousSharing: Boolean,
      contactForOpportunities: Boolean,
      profileVisible: Boolean,
    },

    // Metadata
    status: {
      type: String,
      enum: ["draft", "submitted", "verified", "matched"],
      default: "submitted",
    },
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
skillCensusSchema.index({ user: 1 });
skillCensusSchema.index({ district: 1, mandal: 1 });
skillCensusSchema.index({ status: 1 });
skillCensusSchema.index({ createdAt: -1 });

const SkillCensus = mongoose.model("SkillCensus", skillCensusSchema);

export default SkillCensus;
