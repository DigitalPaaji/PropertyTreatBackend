
import Service from "../models/Service.js";

export const getServices = async (req, res) => {
  try {
    const services = await Service.find({ enabled: true })
      .sort({ order: 1 })
      .select("-__v");

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch services",
    });
  }
};

export const getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({
      slug: req.params.slug,
      enabled: true,
    })
      .populate({
        path: "relatedServices",
        match: { enabled: true },
        select: "slug title shortDescription image pillar",
      })
      .select("-__v");

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch service",
    });
  }
};
