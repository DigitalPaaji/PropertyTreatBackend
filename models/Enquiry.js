
import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: String,
    propertyType: {
      type: String,
      enum: ["residential", "commercial", "other"],
      default: "other",
    },

    service: String,
    subject: String,
    message: String,

    status: {
      type: String,
      enum: ["new", "contacted", "in-progress", "completed", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);
