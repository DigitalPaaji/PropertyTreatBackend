
import mongoose from "mongoose";

const statSchema = new mongoose.Schema(
  {
    value: { type: String, default: "" },
    label: { type: String, default: "" },
  },
  { _id: false }
);

const heroSlideSchema = new mongoose.Schema(
  {
    headingLines: { type: [String], default: [] },
    description: { type: String, default: "" },
    backgroundImage: { type: String, default: "" },
    stats: { type: [statSchema], default: [] },
    buttonText: { type: String, default: "Explore" },
    buttonLink: { type: String, default: "#services" },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const panelSchema = new mongoose.Schema(
  {
    heading: { type: String, default: "" },
    image: { type: String, default: "" },
    buttonText: { type: String, default: "Explore" },
    buttonLink: { type: String, default: "/services" },
  },
  { _id: false }
);

const homepageSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
      immutable: true,
    },

    enabled: { type: Boolean, default: true },

    hero: {
      slides: { type: [heroSlideSchema], default: [] },
      autoplayMs: { type: Number, default: 7000 },
      exploreText: { type: String, default: "Explore Services" },
    },

residential: {
  panels: {
    type: [panelSchema],
    default: [
      {
        heading: "Residential Solutions",
        image: "",
        buttonText: "Explore Residential",
        buttonLink: "/services",
      },
      {
        heading: "Commercial Solutions",
        image: "",
        buttonText: "Explore Commercial",
        buttonLink: "/services/commercial-solutions",
      },
    ],
  },
},

    circularReveal: {
      enabled: { type: Boolean, default: true },
      image: { type: String, default: "" },
      headingLines: { type: [String], default: [] },
      description: { type: String, default: "" },
    },

servicesShowcase: {
  enabled: { type: Boolean, default: true },
  eyebrow: { type: String, default: "PROPERTY TREAT CANADA" },
  heading: {
    type: String,
    default: "Everything your property needs.",
  },
  highlight: {
    type: String,
    default: "All under one roof.",
  },
  description: {
    type: String,
    default: "",
  },
  label: { type: String, default: "Our Solutions" },
  exploreText: { type: String, default: "Explore All" },
  exploreLink: { type: String, default: "/services" },
  bottomText: {
    type: String,
    default: "Discover all our property solutions",
  },
},

    brandPillars: {
      enabled: { type: Boolean, default: true },
      sectionLabel: { type: String, default: "" },
    },

    seo: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      ogImage: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const Homepage =
  mongoose.models.Homepage ||
  mongoose.model("Homepage", homepageSchema);

export default Homepage;
