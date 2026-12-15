
import Footer from "../models/Footer.js";

const DEFAULT_FOOTER = {
  key: "main",
  logo: "/logo-cream.png",
  backgroundImage: "/images/hero-1.webp",
  brandDescription:
    "Smart Property Solutions for residential and commercial spaces.",
  tagline: ["Protect", "Secure", "Style", "Automate"],
  quickLinks: [
    { label: "Home", href: "/", order: 1 },
    { label: "About", href: "/about", order: 2 },
    { label: "Contact", href: "/contact", order: 3 },
  ],
  contact: {
    location: "Canada",
    phone: "",
    email: "",
  },
  socialLinks: [],
  copyright: "Property Treat Canada. All rights reserved.",
  showBackToTop: true,
  enabled: true,
};

const getOrCreateFooter = async () => {
  let footer = await Footer.findOne({ key: "main" });

  if (!footer) {
    footer = await Footer.create(DEFAULT_FOOTER);
  }

  return footer;
};

export const getFooter = async (req, res) => {
  try {
    const footer = await getOrCreateFooter();

    return res.status(200).json({
      success: true,
      data: footer,
    });
  } catch (error) {
    console.error("Get footer error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch footer settings.",
    });
  }
};

export const getAdminFooter = async (req, res) => {
  try {
    const footer = await getOrCreateFooter();

    return res.status(200).json({
      success: true,
      data: footer,
    });
  } catch (error) {
    console.error("Get admin footer error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch footer settings.",
    });
  }
};

export const updateFooter = async (req, res) => {
  try {
    const payload = { ...req.body };

    delete payload._id;
    delete payload.__v;
    delete payload.key;
    delete payload.createdAt;
    delete payload.updatedAt;

    const footer = await Footer.findOneAndUpdate(
      { key: "main" },
      { $set: payload },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Footer settings updated successfully.",
      data: footer,
    });
  } catch (error) {
    console.error("Update footer error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to update footer settings.",
    });
  }
};
