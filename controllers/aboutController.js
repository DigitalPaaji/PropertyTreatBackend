
import About from "../models/About.js";

// Convert nested objects into MongoDB dot notation.
// Arrays are kept intact because they should be updated as a whole.
const flattenObject = (obj, prefix = "", result = {}) => {
  Object.entries(obj || {}).forEach(([key, value]) => {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      !(value instanceof Date)
    ) {
      flattenObject(
        value,
        prefix ? `${prefix}.${key}` : key,
        result
      );
    } else {
      result[prefix ? `${prefix}.${key}` : key] = value;
    }
  });

  return result;
};

// PUBLIC: Fetch published About page
export const getAbout = async (req, res) => {
  try {
    const about = await About.findOne({
      key: "main",
      enabled: true,
    }).lean();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: "About page content not found.",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      data: about,
    });
  } catch (error) {
    console.error("Get About Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch About page content.",
    });
  }
};

// ADMIN: Fetch all About content, including disabled content
export const getAdminAbout = async (req, res) => {
  try {
    const about = await About.findOne({
      key: "main",
    }).lean();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: "About page content not found.",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      data: about,
    });
  } catch (error) {
    console.error("Get Admin About Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch About page content.",
    });
  }
};

// ADMIN: Update About content
export const updateAbout = async (req, res) => {
  try {
    const {
      key,
      _id,
      createdAt,
      updatedAt,
      __v,
      ...content
    } = req.body || {};

    // Do not allow an empty update
    if (!Object.keys(content).length) {
      return res.status(400).json({
        success: false,
        message: "No About page data provided.",
      });
    }

    const updateFields = flattenObject(content);

    // Prevent changes to internal document fields
    delete updateFields.key;
    delete updateFields._id;
    delete updateFields.createdAt;
    delete updateFields.updatedAt;
    delete updateFields.__v;

    const about = await About.findOneAndUpdate(
      { key: "main" },
      {
        $set: updateFields,
        $setOnInsert: { key: "main" },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    ).lean();

    return res.status(200).json({
      success: true,
      message: "About page updated successfully.",
      data: about,
    });
  } catch (error) {
    console.error("Update About Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to update About page.",
    });
  }
};
