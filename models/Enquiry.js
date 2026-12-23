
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
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    service: {
      type: String,
      default: "",
      trim: true,
    },
    subject: {
      type: String,
      required: false, default: "",
      trim: true,
    },
    message: {
      type: String,
      required: false, default: "",
      trim: true,
    },
    additionalFields: { type: Map, of: String, default: {} },
    status: {
      type: String,
      enum: ["new", "contacted", "follow-up", "completed"],
      default: "new",
    },
  },
  { timestamps: true }
);

const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
