
const cleanPayload = (body = {}) => {
  const data = { ...body };

  delete data._id;
  delete data.__v;
  delete data.createdAt;
  delete data.updatedAt;

  return data;
};

const handleError = (res, error, fallback) => {
  console.error(fallback, error);

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A record with this slug or unique value already exists.",
    });
  }

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: fallback,
  });
};

export const createAdminResourceController = (
  Model,
  { populate = false } = {}
) => {
  const getPopulateConfig = () => {
    if (!populate) return null;

    if (Model.modelName === "Pillar") {
      return {
        path: "services",
        select: "slug title shortDescription description image pillar enabled order",
      };
    }

    if (Model.modelName === "Service") {
      return {
        path: "relatedServices",
        select: "slug title shortDescription image pillar enabled order",
      };
    }

    return null;
  };

  const populateRecord = (query) => {
    const config = getPopulateConfig();
    return config ? query.populate(config) : query;
  };

  // GET ALL: includes enabled and disabled records
  const getAll = async (req, res) => {
    try {
      let query = Model.find({}).sort({
        order: 1,
        createdAt: 1,
      });

      query = populateRecord(query);

      const data = await query.select("-__v");

      return res.status(200).json({
        success: true,
        count: data.length,
        data,
      });
    } catch (error) {
      return handleError(res, error, "Unable to fetch records.");
    }
  };

  // CREATE
  const create = async (req, res) => {
    try {
      const payload = cleanPayload(req.body);

      const record = await Model.create(payload);

      const data = await populateRecord(
        Model.findById(record._id)
      ).select("-__v");

      return res.status(201).json({
        success: true,
        message: "Record created successfully.",
        data,
      });
    } catch (error) {
      return handleError(res, error, "Unable to create record.");
    }
  };

  // UPDATE
  const update = async (req, res) => {
    try {
      const payload = cleanPayload(req.body);

      const record = await Model.findById(req.params.id);

      if (!record) {
        return res.status(404).json({
          success: false,
          message: "Record not found.",
        });
      }

      record.set(payload);
      await record.save();

      const data = await populateRecord(
        Model.findById(record._id)
      ).select("-__v");

      return res.status(200).json({
        success: true,
        message: "Record updated successfully.",
        data,
      });
    } catch (error) {
      return handleError(res, error, "Unable to update record.");
    }
  };

  // DELETE
  const remove = async (req, res) => {
    try {
      const record = await Model.findByIdAndDelete(req.params.id);

      if (!record) {
        return res.status(404).json({
          success: false,
          message: "Record not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Record deleted successfully.",
      });
    } catch (error) {
      return handleError(res, error, "Unable to delete record.");
    }
  };

  return {
    getAll,
    create,
    update,
    remove,
  };
};
