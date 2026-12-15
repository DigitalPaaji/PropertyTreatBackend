
import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
    },

    pageType: {
      type: String,
      enum: ["home", "residential", "commercial", "about", "contact"],
      required: true,
    },

    seo: {
      title: String,
      description: String,
      keywords: [String],
      ogImage: String,
    },

    sections: [
      {
        sectionKey: {
          type: String,
          required: true,
        },

        type: {
          type: String,
          required: true,
        },

        title: String,

        enabled: {
          type: Boolean,
          default: true,
        },

        order: {
          type: Number,
          default: 0,
        },

        data: {
          type: mongoose.Schema.Types.Mixed,
          default: {},
        },
      },
    ],

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

pageSchema.index({ slug: 1 });

export default mongoose.model("Page", pageSchema);
