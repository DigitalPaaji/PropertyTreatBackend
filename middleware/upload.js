
import multer from "multer";

const allowedTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/tiff",
]);

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  if (!allowedTypes.has(file.mimetype)) {
    return callback(
      new Error("Only JPG, PNG, WebP, AVIF, GIF and TIFF images are allowed.")
    );
  }

  callback(null, true);
};

export const uploadImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 20,
  },
});
