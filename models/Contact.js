
import mongoose from "mongoose";

const contactFieldSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["text", "email", "tel", "select", "textarea"],
      default: "text",
    },
    placeholder: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    options: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: true }
);

const socialLinkSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      default: "",
    },
    href: {
      type: String,
      trim: true,
      default: "",
    },
    icon: {
      type: String,
      enum: ["instagram", "facebook", "linkedin"],
      default: "instagram",
    },
    enabled: {
      type: Boolean,
      default: true,
    },
  },
  { _id: true }
);

const contactSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
      immutable: true,
    },

    // Banner
    banner: {
      eyebrow: {
        type: String,
        default: "PROPERTY TREAT CANADA",
      },
      title: {
        type: String,
        default: "Contact Us.",
      },
      description: {
        type: String,
        default:
          "Have a property project in mind? Let's talk about the right solutions for your space.",
      },
      image: {
        type: String,
        default: "",
      },
    },

    // Intro section
    intro: {
      eyebrow: {
        type: String,
        default: "GET IN TOUCH",
      },
      heading: {
        type: String,
        default: "Let's make your property work better for you.",
      },
      description: {
        type: String,
        default: "",
      },
      secondaryDescription: {
        type: String,
        default: "",
      },
    },

    // Contact details
    contactDetails: {
      phone: {
        type: String,
        default: "",
      },
      email: {
        type: String,
        default: "",
      },
      location: {
        type: String,
        default: "Serving Residential & Commercial Properties",
      },
      workingHours: {
        type: String,
        default: "Contact us for availability",
      },
    },

    // Enquiry form
    form: {
      eyebrow: {
        type: String,
        default: "SEND AN ENQUIRY",
      },
      title: {
        type: String,
        default: "Get in Touch",
      },
      description: {
        type: String,
        default:
          "Share your goals and tell us a little about your property project.",
      },
      submitLabel: {
        type: String,
        default: "Send an Enquiry",
      },
      successMessage: {
        type: String,
        default:
          "Thank you for contacting us. Our team will get back to you soon.",
      },
      fields: {
        type: [contactFieldSchema],
        default: [],
      },
    },

    mapEmbedUrl: {
      type: String,
      default: "",
    },

    socialLinks: {
      type: [socialLinkSchema],
      default: [],
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Contact =
  mongoose.models.Contact ||
  mongoose.model("Contact", contactSchema);

export default Contact;
