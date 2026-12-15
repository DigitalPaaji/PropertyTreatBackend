
import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    siteName: String,
    tagline: String,
    logo: String,
    favicon: String,

    contact: {
      phone: String,
      email: String,
      address: String,
      serviceArea: String,
      availability: String,
    },

    socialLinks: [
      {
        platform: String,
        url: String,
      },
    ],

    navigation: [
      {
        label: String,
        url: String,
        enabled: {
          type: Boolean,
          default: true,
        },
        order: Number,
      },
    ],

    footer: {
      description: String,
      copyright: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("SiteSettings", siteSettingsSchema);
