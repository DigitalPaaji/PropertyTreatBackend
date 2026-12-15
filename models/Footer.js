
import mongoose from "mongoose";

const quickLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    enabled: { type: Boolean, default: true },
  },
  { _id: true }
);

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true, lowercase: true },
    label: { type: String, default: "" },
    url: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
  },
  { _id: true }
);

const footerSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
    },

    logo: { type: String, default: "/logo-cream.png" },
    backgroundImage: { type: String, default: "/images/hero-1.webp" },

    brandDescription: { type: String, default: "" },
    tagline: { type: [String], default: [] },

    quickLinks: {
      type: [quickLinkSchema],
      default: [],
    },

    contact: {
      location: { type: String, default: "" },
      phone: { type: String, default: "" },
      email: { type: String, default: "" },
    },

    socialLinks: {
      type: [socialLinkSchema],
      default: [],
    },

    copyright: {
      type: String,
      default: "Property Treat Canada. All rights reserved.",
    },

    showBackToTop: { type: Boolean, default: true },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Footer ||
  mongoose.model("Footer", footerSchema);
