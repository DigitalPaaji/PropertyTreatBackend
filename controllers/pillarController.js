
import Pillar from "../models/Pillar.js";

export const getPillars = async (req, res) => {
  try {
    const pillars = await Pillar.find({ enabled: true })
      .populate({
        path: "services",
        match: { enabled: true },
        select: "slug title shortDescription description image pillar order",
      })
      .sort({ order: 1 })
      .select("-__v");

    res.status(200).json({
      success: true,
      count: pillars.length,
      data: pillars,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch pillars",
    });
  }
};
