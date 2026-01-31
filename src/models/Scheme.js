import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide scheme title"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide scheme description"],
    },
    type: {
      type: String,
      required: true,
      enum: ["State Government", "Central Government", "Private", "NGO"],
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Employment",
        "Training",
        "Entrepreneurship",
        "Financial Aid",
        "Education",
        "Health",
        "Other",
      ],
    },
    benefits: {
      type: String,
      required: [true, "Please provide scheme benefits"],
    },
    eligibility: {
      ageMin: Number,
      ageMax: Number,
      income: {
        type: String,
        enum: ["below-1l", "1l-2.5l", "2.5l-5l", "above-5l", "any"],
      },
      education: [
        {
          type: String,
          enum: [
            "below-10th",
            "10th",
            "12th",
            "diploma",
            "graduate",
            "postgraduate",
            "any",
          ],
        },
      ],
      employmentStatus: [
        {
          type: String,
          enum: [
            "unemployed",
            "underemployed",
            "employed",
            "student",
            "freelancer",
            "any",
          ],
        },
      ],
      gender: [
        {
          type: String,
          enum: ["male", "female", "other", "any"],
        },
      ],
      category: [
        {
          type: String,
          enum: ["general", "obc", "sc", "st", "ews", "any"],
        },
      ],
      location: {
        state: String,
        districts: [String],
      },
      other: String,
    },
    deadline: {
      type: Date,
      required: false,
    },
    isOngoing: {
      type: Boolean,
      default: false,
    },
    location: {
      type: String,
      required: true,
    },
    applicationProcess: {
      steps: [String],
      documentsRequired: [String],
      applicationLink: String,
    },
    contactInfo: {
      email: String,
      phone: String,
      website: String,
      address: String,
    },
    status: {
      type: String,
      enum: ["draft", "active", "closed", "archived"],
      default: "active",
    },
    applicationCount: {
      type: Number,
      default: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

// Index for search and filtering
schemeSchema.index({ title: "text", description: "text" });
schemeSchema.index({ category: 1, type: 1, status: 1 });

export default mongoose.model("Scheme", schemeSchema);
