
import mongoose from "mongoose";
import Homepage from "../models/Homepage.js";

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/property_treat";

const seed = {
  hero: {
    autoplayMs: 7000,
    exploreText: "Explore Services",
    slides: [
      {
        headingLines: ["Smart Spaces.", "Thoughtfully", "Transformed."],
        description:
          "Protect, secure, style and automate your property with intelligent solutions designed around your lifestyle.",
        backgroundImage:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
        stats: [
          { value: "04", label: "Core solution pillars" },
          { value: "01", label: "Partner for every detail" },
        ],
        buttonText: "Explore Services",
        buttonLink: "/services",
        enabled: true,
        order: 1,
      },
      {
        headingLines: ["Protect More.", "Live Better.", "Do It Smarter."],
        description:
          "Discover integrated security, automation and design solutions for residential and commercial spaces.",
        backgroundImage:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
        stats: [
          { value: "Smart", label: "Technology integration" },
          { value: "Complete", label: "Property solutions" },
        ],
        buttonText: "Discover Solutions",
        buttonLink: "/services",
        enabled: true,
        order: 2,
      },
    ],
  },

  residential: {
    eyebrow: "RESIDENTIAL & COMMERCIAL",
    heading: "Spaces made smarter.",
    video: "/reel.mp4",
    videoPoster: "/images/hero-1.jpg",
    description:
      "Thoughtful technology and design for better living and working spaces.",
    panels: [
      {
        eyebrow: "01 / Residential",
        title: "Residential Solutions",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
        alt: "Modern residential architecture",
        href: "/services",
        cta: "Explore residential",
        tone: "dark",
        enabled: true,
      },
      {
        eyebrow: "02 / Commercial",
        title: "Commercial Solutions",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
        alt: "Modern commercial architecture",
        href: "/services/commercial-solutions",
        cta: "Explore commercial",
        tone: "red",
        enabled: true,
      },
    ],
    bottomStatement: "One partner. Every detail considered.",
    bottomLinkText: "Explore all solutions",
    bottomLink: "/services",
  },

  circularReveal: {
    enabled: true,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90",
    headingLines: [
      "Every Detail.",
      "Every Space.",
      "Every Possibility.",
    ],
    description:
      "From intelligent security to refined interiors and customized property solutions, we help make every space more functional, protected and visually appealing.",
  },

  servicesShowcase: {
    enabled: true,
    eyebrow: "PROPERTY TREAT CANADA",
    heading: "Everything your property needs.",
    highlight: "All under one roof.",
    description: "Discover solutions designed around your property.",
    label: "Our Solutions",
    exploreText: "Explore All",
    exploreLink: "/services",
    bottomText: "Discover all our property solutions",
  },

  brandPillars: {
    enabled: true,
    sectionLabel: "OUR APPROACH",
  },
};

async function run() {
  try {
    await mongoose.connect(MONGO_URI);

    const existing = await Homepage.findOne({ key: "main" });

    if (!existing) {
      await Homepage.create({
        key: "main",
        enabled: true,
        ...seed,
      });
      console.log("Created homepage with initial content.");
    } else {
      // Preserve existing admin content. Only populate empty sections.
      const update = {};

      if (!existing.hero?.slides?.length) {
        update.hero = seed.hero;
      }

      if (!existing.residential?.panels?.length) {
        update.residential = seed.residential;
      }

      if (!existing.circularReveal?.image) {
        update.circularReveal = seed.circularReveal;
      }

      if (!existing.servicesShowcase?.heading) {
        update.servicesShowcase = seed.servicesShowcase;
      }

      if (!existing.brandPillars?.sectionLabel) {
        update.brandPillars = seed.brandPillars;
      }

      if (Object.keys(update).length) {
        await Homepage.updateOne({ key: "main" }, { $set: update });
        console.log("Populated empty homepage sections.");
      } else {
        console.log("Homepage already has content. No changes made.");
      }
    }
  } catch (error) {
    console.error("Homepage seed failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
