
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import Service from "./models/Service.js";
import { serviceDetails } from "./data/serviceDetails.js";

// Assign each service to its relevant brand pillar.
const pillarMap = {
  "smart-security-access": "secure",
  "window-films": "protect",
  "surface-protection": "protect",
  "property-care": "protect",
  "wraps-customization": "style",
  "signs-graphics": "style",
  "blinds-window-coverings": "style",
  "smart-lighting": "automate",
  "audio-entertainment": "automate",
  "smart-home": "automate",
};

// Card images used by ServicesShowcase.
// These paths must exist inside your frontend public folder.
const cardMediaMap = {
  "smart-security-access": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "window-films": {
    before: "/images/commercial/before.webp",
    after: "/images/commercial/after.webp",
  },
  "surface-protection": {
    before: "/images/residential/before.webp",
    after: "/images/residential/afterlight.webp",
  },
  "wraps-customization": {
    before: "/images/residential/before.webp",
    after: "/images/residential/after.webp",
  },
  "signs-graphics": {
    before: "/images/residential/before.webp",
    after: "/images/residential/afterlight.webp",
  },
  "blinds-window-coverings": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "smart-lighting": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "audio-entertainment": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "smart-home": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "property-care": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
  "commercial-solutions": {
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
  },
};

const seedServices = async () => {
  try {
    await connectDB();

    console.log("Starting service migration...");

    for (let index = 0; index < serviceDetails.length; index++) {
      const service = serviceDetails[index];

      // Remove React icon components before saving to MongoDB.
      const { icon, ...safeService } = service;

      const cardImages = cardMediaMap[service.slug] || {};

      const serviceData = {
        ...safeService,

        // Main service information
        slug: service.slug,
        title: service.title,
        number: service.number || String(index + 1).padStart(2, "0"),
        category: service.category || "",
        pillar: pillarMap[service.slug],
        shortDescription: service.shortDescription || "",
        description: service.description || "",
        image: service.image || "",

        // Preserve the existing service items.
        // Your schema must use services, NOT offerings.
        services: (service.services || []).map((item, itemIndex) => ({
          title: item.title,
          slug: item.slug || "",
          description: item.description || "",
          image: item.image || "",
          gallery: item.gallery || [],
          enabled: true,
          order: itemIndex + 1,
        })),

        // Images and card display settings.
        cardMedia: {
          mode: "beforeAfter",
          defaultImage: service.image || "",
          beforeImage: cardImages.before || service.image || "",
          afterImage: cardImages.after || service.image || "",
        },

        // Default page settings.
        enabled: true,
        residential: true,
        commercial: true,
        order: index + 1,

        // SEO information.
        seo: {
          title: `${service.title} | Property Treat Canada`,
          description:
            service.shortDescription ||
            service.description ||
            "",
          keywords: [
            service.title,
            service.category || "",
            "Property Treat Canada",
          ].filter(Boolean),
          ogImage: service.image || "",
        },
      };

      await Service.findOneAndUpdate(
        { slug: service.slug },
        { $set: serviceData },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log(`Migrated: ${service.title}`);
    }

    const total = await Service.countDocuments();

    console.log("--------------------------------");
    console.log("Service migration completed!");
    console.log(`Total services in database: ${total}`);
    console.log("--------------------------------");

    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
};

seedServices();
