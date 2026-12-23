
import mongoose from "mongoose";

const imageSectionSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, default: "" },
    title: { type: String, default: "" },
    heading: { type: String, default: "" },
    description: { type: String, default: "" },

    image: { type: String, default: "" },
    imageAlt: { type: String, default: "" },

    buttonText: { type: String, default: "" },
    buttonLink: { type: String, default: "" },

    // Compatibility with existing admin field names
    buttonLabel: { type: String, default: "" },
    href: { type: String, default: "" },

    enabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const pillarSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    description: { type: String, default: "" },
    icon: { type: String, default: "shield" },
    image: { type: String, default: "" },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const valueSchema = new mongoose.Schema(
  {
    number: { type: String, default: "" },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const aboutSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
      index: true,
    },

    hero: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      highlightedHeading: { type: String, default: "" },
      highlight: { type: String, default: "" },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      imageAlt: { type: String, default: "" },
      imageLabel: { type: String, default: "" },
      imageCaption: { type: String, default: "" },
      buttonText: { type: String, default: "" },
      buttonLink: { type: String, default: "/services" },
      buttonLabel: { type: String, default: "" },
      buttonHref: { type: String, default: "" },
      stripLeft: { type: String, default: "" },
      stripRight: { type: String, default: "" },
    },

    story: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      highlightedHeading: { type: String, default: "" },
      highlight: { type: String, default: "" },
      paragraphs: { type: [String], default: [] },
      closingText: { type: String, default: "" },
    },

    pillarsSection: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      description: { type: String, default: "" },
    },

    pillars: {
      type: [pillarSchema],
      default: [],
    },

    servicesSection: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      highlightedHeading: { type: String, default: "" },
      highlight: { type: String, default: "" },
      description: { type: String, default: "" },
    },

    propertySection: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      description: { type: String, default: "" },

      residential: {
        type: imageSectionSchema,
        default: () => ({}),
      },

      commercial: {
        type: imageSectionSchema,
        default: () => ({}),
      },
    },

    whySection: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      highlightedHeading: { type: String, default: "" },
      highlight: { type: String, default: "" },
      description: { type: String, default: "" },
      buttonText: { type: String, default: "" },
      buttonLink: { type: String, default: "/contact" },
      buttonLabel: { type: String, default: "" },
      buttonHref: { type: String, default: "" },
    },

    values: {
      type: [valueSchema],
      default: [],
    },

    cta: {
      enabled: { type: Boolean, default: true },
      eyebrow: { type: String, default: "" },
      heading: { type: String, default: "" },
      highlightedHeading: { type: String, default: "" },
      highlight: { type: String, default: "" },
      description: { type: String, default: "" },
      primaryButtonText: { type: String, default: "" },
      primaryButtonLink: { type: String, default: "/contact" },
      secondaryButtonText: { type: String, default: "" },
      secondaryButtonLink: { type: String, default: "/services" },
      footerText: { type: String, default: "" },
    },

    seo: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      keywords: { type: [String], default: [] },
      ogImage: { type: String, default: "" },
    },

    enabled: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.About ||
  mongoose.model("About", aboutSchema);
