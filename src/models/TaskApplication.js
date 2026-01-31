import mongoose from "mongoose";

const taskApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    availability: [
      {
        type: String,
        required: true,
      },
    ],
    skills: [
      {
        type: String,
        required: true,
      },
    ],
    experience: {
      type: String,
    },
    motivation: {
      type: String,
    },
    phone: {
      type: String,
      required: true,
    },
    emergencyContact: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "withdrawn"],
      default: "pending",
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    reviewedAt: Date,
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    adminNotes: String,
    attendance: {
      marked: {
        type: Boolean,
        default: false,
      },
      present: {
        type: Boolean,
        default: false,
      },
      markedAt: Date,
      markedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
taskApplicationSchema.index({ user: 1, task: 1 });
taskApplicationSchema.index({ task: 1, status: 1 });
taskApplicationSchema.index({ status: 1 });

const TaskApplication = mongoose.model(
  "TaskApplication",
  taskApplicationSchema
);

export default TaskApplication;
