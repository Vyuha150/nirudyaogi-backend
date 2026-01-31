import mongoose from "mongoose";

const schemeApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    scheme: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scheme",
      required: true,
    },
    personalDetails: {
      fullName: {
        type: String,
        required: true,
      },
      phone: {
        type: String,
        required: true,
      },
      email: String,
      aadhaar: {
        type: String,
        required: true,
      },
      dob: Date,
      gender: {
        type: String,
        enum: ["male", "female", "other"],
      },
    },
    address: {
      category: {
        type: String,
        enum: ["general", "obc", "sc", "st", "ews"],
      },
      district: String,
      mandal: String,
      pincode: String,
      fullAddress: String,
    },
    eligibilityInfo: {
      annualIncome: {
        type: String,
        enum: ["below-1l", "1l-2.5l", "2.5l-5l", "above-5l"],
      },
      employmentStatus: {
        type: String,
        enum: [
          "unemployed",
          "underemployed",
          "student",
          "freelancer",
          "employed",
        ],
      },
      education: {
        type: String,
        enum: ["10th", "12th", "diploma", "graduate", "postgraduate"],
      },
      reason: String,
    },
    documents: [
      {
        name: String,
        type: String,
        url: String,
        uploadedAt: Date,
      },
    ],
    eligibilityCheck: {
      checked: {
        type: Boolean,
        default: false,
      },
      eligible: {
        type: Boolean,
        default: false,
      },
      score: Number,
      details: [
        {
          requirement: String,
          met: Boolean,
          userValue: String,
        },
      ],
    },
    status: {
      type: String,
      enum: [
        "draft",
        "submitted",
        "under-review",
        "approved",
        "rejected",
        "withdrawn",
      ],
      default: "submitted",
    },
    adminNotes: String,
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviewedAt: Date,
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    declaration: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
schemeApplicationSchema.index({ user: 1, scheme: 1 });
schemeApplicationSchema.index({ status: 1, submittedAt: -1 });

export default mongoose.model("SchemeApplication", schemeApplicationSchema);
