
import Service from "../models/Service.js";

export const getServices = async (req, res) => {
  try {
    const filter = { enabled: true };

    // Optional category filters
    if (req.query.residential === "true") {
      filter.residential = true;
    }

    if (req.query.commercial === "true") {
      filter.commercial = true;
    }

    // Optional: only services explicitly assigned to neither category
    if (
      req.query.residential === "false" &&
      req.query.commercial === "false"
    ) {
      filter.residential = false;
      filter.commercial = false;
    }

    const services = await Service.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .select("-__v");

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    console.error("Get services error:", error);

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
        select: "slug title shortDescription image pillar residential commercial",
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
    console.error("Get service error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch service",
    });
  }
};