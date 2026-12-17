import Footer from "../models/Footer.js";

const DEFAULT_FOOTER = {
  key: "main",

  brandDescription:
    "Smart Property Solutions for residential and commercial spaces. We bring protection, security, style and automation together under one roof.",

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
    const {
      brandDescription,
      tagline,
      quickLinks,
      contact,
      socialLinks,
      enabled,
    } = req.body;

    const payload = {
      brandDescription,
      tagline,
      quickLinks,
      contact,
      socialLinks,
      enabled,
    };

    // Remove undefined fields so partial updates remain safe.
    Object.keys(payload).forEach((key) => {
      if (payload[key] === undefined) delete payload[key];
    });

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