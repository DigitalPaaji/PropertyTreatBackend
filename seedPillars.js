
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import Pillar from "./models/Pillar.js";
import Service from "./models/Service.js";

const pillarData = [
  {
    id: "protect",
    name: "Protect",
    text: "Your existing text",
    slugs: [
      "window-films",
      "surface-protection",
      "property-care",
    ],
    images: [
      "/images/protect/protect-1.webp",
      "/images/protect/protect-2.webp",
      "/images/protect/protect-3.webp",
    ],
    order: 1,
  },
  {
    id: "secure",
    name: "Secure",
    text: "Your existing text",
    slugs: [
      "smart-security-access",
    ],
    images: [
      "/images/secure/secure-1.webp",
      "/images/secure/secure-2.webp",
      "/images/secure/secure-3.webp",
    ],
    order: 2,
  },
  {
    id: "style",
    name: "Style",
    text: "Your existing text",
    slugs: [
      "wraps-customization",
      "signs-graphics",
      "blinds-window-coverings",
    ],
    images: [
      "/images/style/style-1.webp",
      "/images/style/style-2.webp",
      "/images/style/style-3.webp",
    ],
    order: 3,
  },
  {
    id: "automate",
    name: "Automate",
    text: "Your existing text",
    slugs: [
      "smart-lighting",
      "audio-entertainment",
      "smart-home",
    ],
    images: [
      "/images/automate/automate-1.webp",
      "/images/automate/automate-2.webp",
      "/images/automate/automate-3.webp",
    ],
    order: 4,
  },
];

const seedPillars = async () => {
  try {
    await connectDB();

    console.log("Starting pillar migration...");

    for (const pillar of pillarData) {
      // Find service documents using their slugs.
      const serviceDocs = await Service.find({
        slug: { $in: pillar.slugs },
        enabled: true,
      }).select("_id slug");

      const foundSlugs = serviceDocs.map((service) => service.slug);

      // Report any service slugs that could not be linked.
      const missingSlugs = pillar.slugs.filter(
        (slug) => !foundSlugs.includes(slug)
      );

      if (missingSlugs.length) {
        console.warn(
          `Missing services for ${pillar.name}:`,
          missingSlugs.join(", ")
        );
      }

      // Save pillar with actual MongoDB service references.
      await Pillar.findOneAndUpdate(
        { id: pillar.id },
        {
          $set: {
            id: pillar.id,
            name: pillar.name,
            text: pillar.text,
            images: pillar.images,
            services: serviceDocs.map((service) => service._id),
            enabled: true,
            order: pillar.order,
          },
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log(
        `Migrated: ${pillar.name} (${serviceDocs.length} services)`
      );
    }

    const total = await Pillar.countDocuments();

    console.log("--------------------------------");
    console.log("Pillar migration completed!");
    console.log(`Total pillars in database: ${total}`);
    console.log("--------------------------------");

    process.exit(0);
  } catch (error) {
    console.error("Pillar migration failed:", error);
    process.exit(1);
  }
};

seedPillars();
