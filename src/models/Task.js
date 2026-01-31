import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide task title"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide task description"],
    },
    host: {
      name: {
        type: String,
        required: true,
      },
      type: {
        type: String,
        enum: ["Government", "NGO", "Private", "Community"],
        required: true,
      },
      phone: String,
      email: String,
      verified: {
        type: Boolean,
        default: false,
      },
    },
    location: {
      type: String,
      required: true,
    },
    address: String,
    date: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    time: String,
    points: {
      type: Number,
      required: true,
      min: 0,
    },
    spots: {
      type: Number,
      required: true,
      min: 1,
    },
    spotsLeft: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Healthcare",
        "Education",
        "Environment",
        "Technology",
        "Social Welfare",
        "Agriculture",
        "Other",
      ],
    },
    skills: [
      {
        type: String,
      },
    ],
    requirements: [
      {
        type: String,
      },
    ],
    benefits: [
      {
        type: String,
      },
    ],
    badge: {
      type: String,
    },
    status: {
      type: String,
      enum: ["draft", "active", "completed", "cancelled"],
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

// Text index for search
taskSchema.index({ title: "text", description: "text", location: "text" });

const Task = mongoose.model("Task", taskSchema);

export default Task;
