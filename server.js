import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import multer from "multer";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import adminServiceRoutes from "./routes/adminServiceRoutes.js";
import adminPillarRoutes from "./routes/adminPillarRoutes.js";
import footerRoutes from "./routes/footerRoutes.js";
import adminFooterRoutes from "./routes/adminFooterRoutes.js";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import pillarRoutes from "./routes/pillarRoutes.js";
import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import homepageRoutes from "./routes/homepageRoutes.js";
import adminHomepageRoutes from "./routes/adminHomepageRoutes.js";

import path from "path";
import adminUploadRoutes from "./routes/adminUploadRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";

dotenv.config();

const app = express();

app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

app.use(
  cors({
    origin: [process.env.CLIENT_URL, process.env.ADMIN_URL],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));




// Your existing authentication routes
app.use("/api/admin/auth", adminAuthRoutes);

// Existing public website routes - KEEP THESE
app.use("/api/services", serviceRoutes);
app.use("/api/pillars", pillarRoutes);
app.use("/api/homepage", homepageRoutes);
app.use("/api/admin/homepage", adminHomepageRoutes);

// New protected admin CRUD routes
app.use("/api/admin/services", adminServiceRoutes);
app.use("/api/admin/pillars", adminPillarRoutes);


app.use("/api/footer", footerRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin/footer", adminFooterRoutes);

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/admin/upload", adminUploadRoutes);
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Property Treat API is running." });
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Image size must not exceed 10 MB."
          : err.message,
    });
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Something went wrong.",
    });
  }

  next();
});

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});


// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";

// import connectDB from "./config/db.js";
// import serviceRoutes from "./routes/serviceRoutes.js";
// import pillarRoutes from "./routes/pillarRoutes.js";

// dotenv.config();

// const app = express();

// app.use(helmet());
// app.use(cors());
// app.use(express.json());
// app.use(morgan("dev"));

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Property Treat API is running",
//   });
// });

// app.use("/api/services", serviceRoutes);
// app.use("/api/pillars", pillarRoutes);

// const PORT = process.env.PORT || 8000;

// const startServer = async () => {
//   try {
//     await connectDB();

//     app.listen(PORT, () => {
//       console.log(`Server running on http://localhost:${PORT}`);
//     });
//   } catch (error) {
//     console.error("Server startup failed:", error.message);
//     process.exit(1);
//   }
// };

// startServer();
