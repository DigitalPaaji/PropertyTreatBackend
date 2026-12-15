
import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    name: String,
    designation: String,
    review: {
      type: String,
      required: true,
    },
    service: String,
    image: String,

    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },

    enabled: {
      type: Boolean,
      default: true,
    },

    order: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Testimonial", testimonialSchema);
