
import mongoose from "mongoose";

const pillarSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    text: {
      type: String,
      default: "",
    },

    images: {
      type: [String],
      default: [],
    },

    services: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],

    enabled: {
      type: Boolean,
      default: true,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

pillarSchema.index({ enabled: 1, order: 1 });

export default mongoose.models.Pillar ||
  mongoose.model("Pillar", pillarSchema);
