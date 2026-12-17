
import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import Enquiry from "../models/Enquiry.js";

const DEFAULT_FIELDS = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Your name",
    required: true,
    enabled: true,
    order: 0,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Your email address",
    required: true,
    enabled: true,
    order: 1,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Your phone number",
    required: false,
    enabled: true,
    order: 2,
  },
  {
    name: "service",
    label: "Service Interested In",
    type: "select",
    placeholder: "Select a service",
    required: false,
    enabled: true,
    options: [
      "Smart Security & Access",
      "Window Films & Glass Protection",
      "Surface Protection / PPF",
      "Wraps & Surface Customization",
      "Signs, Stickers & Decals",
      "Blinds & Window Coverings",
      "Smart Lighting",
      "Audio & Entertainment",
      "Smart Home & Connectivity",
      "Property Care",
      "Commercial Property Solutions",
      "Other",
    ],
    order: 3,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What is your enquiry about?",
    required: true,
    enabled: true,
    order: 4,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell us a little about your project...",
    required: true,
    enabled: true,
    order: 5,
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getContactDocument = async () => {
  let contact = await Contact.findOne({ key: "main" });

  if (!contact) {
    contact = await Contact.create({
      key: "main",
      isPublished: true,
      form: {
        fields: DEFAULT_FIELDS,
      },
    });
  }

  return contact;
};

const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

// ==========================================
// PUBLIC: GET CONTACT SETTINGS
// GET /api/contact
// ==========================================

export const getContact = async (req, res) => {
  try {
    const contact = await getContactDocument();

    if (!contact.isPublished) {
      return sendError(
        res,
        404,
        "Contact page is currently unavailable."
      );
    }

    return res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error("Get contact error:", error);

    return sendError(
      res,
      500,
      "Unable to load contact settings."
    );
  }
};

// ==========================================
// ADMIN: GET CONTACT SETTINGS
// GET /api/contact/admin
// ==========================================

export const getAdminContact = async (req, res) => {
  try {
    const contact = await getContactDocument();

    return res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error("Get admin contact error:", error);

    return sendError(
      res,
      500,
      "Unable to load contact settings."
    );
  }
};

// ==========================================
// ADMIN: UPDATE CONTACT SETTINGS
// PUT /api/contact/admin
// ==========================================

export const updateContact = async (req, res) => {
  try {
    const data = req.body || {};

    if (
      data.form &&
      data.form.fields !== undefined &&
      !Array.isArray(data.form.fields)
    ) {
      return sendError(
        res,
        400,
        "Form fields must be an array."
      );
    }

    if (Array.isArray(data.form?.fields)) {
      const enabledFields = data.form.fields.filter(
        (field) => field.enabled !== false
      );

      const names = enabledFields.map((field) =>
        String(field.name || "").trim()
      );

      if (names.some((name) => !name)) {
        return sendError(
          res,
          400,
          "Every enabled form field needs a name."
        );
      }

      if (new Set(names).size !== names.length) {
        return sendError(
          res,
          400,
          "Form field names must be unique."
        );
      }

      const allowedTypes = [
        "text",
        "email",
        "tel",
        "number",
        "select",
        "textarea",
        "url",
        "date",
      ];

      for (const field of data.form.fields) {
        if (!field.name || !field.label) {
          return sendError(
            res,
            400,
            "Every form field needs a name and label."
          );
        }

        if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(field.name)) {
          return sendError(
            res,
            400,
            `Invalid field name: ${field.name}`
          );
        }

        if (!allowedTypes.includes(field.type || "text")) {
          return sendError(
            res,
            400,
            `Invalid field type for ${field.name}.`
          );
        }

        if (
          field.type === "select" &&
          !Array.isArray(field.options)
        ) {
          return sendError(
            res,
            400,
            `Options must be an array for ${field.label}.`
          );
        }
      }
    }

    // Do not allow the admin payload to change the document key.
    const { key, _id, __v, ...updateData } = data;

    const contact = await Contact.findOneAndUpdate(
      { key: "main" },
      {
        $set: updateData,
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
      message: "Contact page settings updated successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Update contact error:", error);

    return sendError(
      res,
      500,
      error.message || "Unable to update contact settings."
    );
  }
};

// ==========================================
// PUBLIC: SUBMIT ENQUIRY
// POST /api/contact/enquiries
// ==========================================

export const createEnquiry = async (req, res) => {
  try {
    const body = req.body || {};

    const contact = await getContactDocument();

    if (!contact.isPublished) {
      return sendError(
        res,
        404,
        "The enquiry form is currently unavailable."
      );
    }

    const configuredFields = Array.isArray(contact.form?.fields)
      ? contact.form.fields
          .filter((field) => field.enabled !== false)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
      : DEFAULT_FIELDS;

    // Validate all enabled required fields.
    for (const field of configuredFields) {
      const value = body[field.name];

      if (
        field.required &&
        (value === undefined ||
          value === null ||
          String(value).trim() === "")
      ) {
        return sendError(
          res,
          400,
          `${field.label} is required.`
        );
      }

      // Validate select options against the configured options.
      if (
        field.type === "select" &&
        value !== undefined &&
        value !== null &&
        String(value).trim() !== "" &&
        Array.isArray(field.options) &&
        !field.options.includes(String(value))
      ) {
        return sendError(
          res,
          400,
          `Please select a valid option for ${field.label}.`
        );
      }
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    // These fields are required by the standard Enquiry model.
    if (!name || !email || !subject || !message) {
      return sendError(
        res,
        400,
        "Name, email, subject and message are required."
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return sendError(
        res,
        400,
        "Please enter a valid email address."
      );
    }

    const standardFields = [
      "name",
      "email",
      "phone",
      "service",
      "subject",
      "message",
    ];

    const additionalFields = {};

    for (const field of configuredFields) {
      if (standardFields.includes(field.name)) continue;

      const value = body[field.name];

      if (value !== undefined && value !== null) {
        additionalFields[field.name] = String(value).trim();
      }
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone: String(body.phone || "").trim(),
      service: String(body.service || "").trim(),
      subject,
      message,
      additionalFields,
    });

    return res.status(201).json({
      success: true,
      message:
        contact.form?.successMessage ||
        "Your enquiry has been submitted successfully.",
      data: {
        id: enquiry._id,
      },
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return sendError(
      res,
      500,
      "Unable to submit your enquiry. Please try again."
    );
  }
};

// ==========================================
// ADMIN: LIST ENQUIRIES
// GET /api/contact/admin/enquiries
// ==========================================

export const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      data: enquiries,
    });
  } catch (error) {
    console.error("Get enquiries error:", error);

    return sendError(
      res,
      500,
      "Unable to load enquiries."
    );
  }
};

// ==========================================
// ADMIN: UPDATE ENQUIRY STATUS
// PATCH /api/contact/admin/enquiries/:id
// ==========================================

export const updateEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body || {};

    const allowedStatuses = [
      "new",
      "contacted",
      "follow-up",
      "completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return sendError(
        res,
        400,
        "Invalid enquiry status."
      );
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return sendError(
        res,
        400,
        "Invalid enquiry ID."
      );
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!enquiry) {
      return sendError(res, 404, "Enquiry not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully.",
      data: enquiry,
    });
  } catch (error) {
    console.error("Update enquiry status error:", error);

    return sendError(
      res,
      500,
      "Unable to update enquiry."
    );
  }
};

// ==========================================
// ADMIN: DELETE ENQUIRY
// DELETE /api/contact/admin/enquiries/:id
// ==========================================

export const deleteEnquiry = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return sendError(
        res,
        400,
        "Invalid enquiry ID."
      );
    }

    const enquiry = await Enquiry.findByIdAndDelete(
      req.params.id
    );

    if (!enquiry) {
      return sendError(res, 404, "Enquiry not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Delete enquiry error:", error);

    return sendError(
      res,
      500,
      "Unable to delete enquiry."
    );
  }
};
