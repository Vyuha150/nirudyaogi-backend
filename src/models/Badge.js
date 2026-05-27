import mongoose from "mongoose";

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a badge name"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide a badge description"],
    },
    icon: {
      type: String,
      required: [true, "Please provide an icon URL or identifier"],
    },
    requirementType: {
      type: String,
      enum: ["points", "actions", "membership"],
      default: "points",
    },
    requirementValue: {
      type: Number,
      required: true,
    },
    requirement: String,
  },
  {
    timestamps: true,
  }
);

const Badge = mongoose.model("Badge", badgeSchema);

export default Badge;
