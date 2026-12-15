
import mongoose from "mongoose";

const serviceItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    gallery: {
      type: [String],
      default: [],
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: true }
);

const beforeAfterSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    description: String,
    beforeImage: String,
    afterImage: String,
    enabled: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: true }
);

const serviceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    number: String,

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: String,

    pillar: {
      type: String,
      enum: ["protect", "secure", "style", "automate"],
    },

    shortDescription: String,
    description: String,

    image: String,

    hero: {
      heading: String,
      subheading: String,
      image: String,
      backgroundVideo: String,
      buttonText: String,
      buttonLink: String,
    },

    images: {
      main: String,
      gallery: {
        type: [String],
        default: [],
      },
    },

    cardMedia: {
      mode: {
        type: String,
        enum: ["default", "beforeAfter"],
        default: "default",
      },
      defaultImage: String,
      beforeImage: String,
      afterImage: String,
    },

    intro: {
      heading: String,
      description: String,
      image: String,
    },

    services: {
      type: [serviceItemSchema],
      default: [],
    },

    beforeAfter: {
      type: [beforeAfterSchema],
      default: [],
    },

    relatedServices: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],

    cta: {
      heading: String,
      description: String,
      buttonText: String,
      buttonLink: String,
    },

    seo: {
      title: String,
      description: String,
      keywords: {
        type: [String],
        default: [],
      },
      ogImage: String,
    },

    residential: {
      type: Boolean,
      default: true,
    },

    commercial: {
      type: Boolean,
      default: true,
    },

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

// `unique: true` on slug already creates its index.
serviceSchema.index({ enabled: 1, order: 1 });

export default mongoose.models.Service ||
  mongoose.model("Service", serviceSchema);
