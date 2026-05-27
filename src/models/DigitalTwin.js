import mongoose from "mongoose";

const digitalTwinSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    responses: [
      {
        questionId: String,
        answer: String,
      },
    ],
    personalityType: {
      type: String,
      required: true,
    },
    traits: [
      {
        label: String,
        value: Number,
      },
    ],
    tips: [String],
  },
  {
    timestamps: true,
  }
);

const DigitalTwin = mongoose.model("DigitalTwin", digitalTwinSchema);

export default DigitalTwin;
