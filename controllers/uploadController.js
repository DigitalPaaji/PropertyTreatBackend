
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const uploadDirectory = path.join(process.cwd(), "uploads");

export const uploadAdminImages = async (req, res) => {
  const savedFiles = [];

  try {
    const files = req.files || (req.file ? [req.file] : []);

    if (!files.length) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image.",
      });
    }

    await fs.mkdir(uploadDirectory, { recursive: true });

    for (const file of files) {
      const metadata = await sharp(file.buffer, {
        failOn: "error",
      }).metadata();

      if (!metadata.width || !metadata.height) {
        throw new Error(`Invalid image: ${file.originalname}`);
      }

      const filename = `${randomUUID()}.webp`;
      const outputPath = path.join(uploadDirectory, filename);

      await sharp(file.buffer)
        .rotate()
        .webp({
          quality: 82,
          effort: 5,
          smartSubsample: true,
        })
        .toFile(outputPath);

      savedFiles.push({
        filename,
        url: `/uploads/${filename}`,
        size: (await fs.stat(outputPath)).size,
        width: metadata.width,
        height: metadata.height,
        format: "webp",
      });
    }

    const baseUrl = (
      process.env.SERVER_URL ||
      `${req.protocol}://${req.get("host")}`
    ).replace(/\/$/, "");

    const images = savedFiles.map((file) => ({
      ...file,
      url: `${baseUrl}${file.url}`,
    }));

    return res.status(201).json({
      success: true,
      message: "Images uploaded and converted to WebP successfully.",
      data: {
        images,
        image: images[0],
      },
    });
  } catch (error) {
    // Remove files created during an unsuccessful request.
    await Promise.all(
      savedFiles.map((file) =>
        fs.unlink(path.join(uploadDirectory, file.filename)).catch(() => {})
      )
    );

    console.error("Image upload error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to upload images.",
    });
  }
};
