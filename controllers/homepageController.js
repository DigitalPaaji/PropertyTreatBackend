
import Homepage from "../models/Homepage.js";

const DEFAULT_HOMEPAGE = {
  key: "main",
  enabled: true,

  hero: {
    autoplayMs: 7000,
    exploreText: "Explore Services",
    slides: [],
  },

residential: {
  panels: [
    {
      heading: "Residential Solutions",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      buttonText: "Explore Residential",
      buttonLink: "/services",
    },
    {
      heading: "Commercial Solutions",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
      buttonText: "Explore Commercial",
      buttonLink: "/services/commercial-solutions",
    },
  ],
},

  circularReveal: {
    enabled: true,
    image: "",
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
  description:
    "From smart security and glass protection to custom interiors and intelligent automation, discover solutions designed around your property.",
  label: "Our Solutions",
  exploreText: "Explore All",
  exploreLink: "/services",
  bottomText: "Discover all our property solutions",
},

  brandPillars: {
    enabled: true,
    sectionLabel: "",
  },
};

async function getOrCreateHomepage() {
  let homepage = await Homepage.findOne({ key: "main" });

  if (!homepage) {
    homepage = await Homepage.create(DEFAULT_HOMEPAGE);
  }

  return homepage;
}

// Public homepage settings
export const getHomepage = async (req, res) => {
  try {
    const homepage = await getOrCreateHomepage();

    if (homepage.enabled === false) {
      return res.status(200).json({
        success: true,
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      data: homepage,
    });
  } catch (error) {
    console.error("Get homepage error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load homepage settings.",
    });
  }
};

// Admin homepage settings
export const getAdminHomepage = async (req, res) => {
  try {
    const homepage = await getOrCreateHomepage();

    return res.status(200).json({
      success: true,
      data: homepage,
    });
  } catch (error) {
    console.error("Get admin homepage error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load homepage settings.",
    });
  }
};

// Update homepage settings
export const updateHomepage = async (req, res) => {
  try {
    const allowedFields = [
      "enabled",
      "hero",
      "residential",
      "circularReveal",
      "servicesShowcase",
      "brandPillars",
      "seo",
    ];

    const update = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        update[field] = req.body[field];
      }
    });

    if (Object.keys(update).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid homepage fields were provided.",
      });
    }

    const homepage = await Homepage.findOneAndUpdate(
      { key: "main" },
      {
        $set: update,
        $setOnInsert: { key: "main" },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Homepage settings updated successfully.",
      data: homepage,
    });
  } catch (error) {
    console.error("Update homepage error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to update homepage settings.",
    });
  }
};
