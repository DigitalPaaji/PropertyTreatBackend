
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

      // Track the file before conversion so partial files are also cleaned up.
      savedFiles.push({ filename, outputPath });

      await sharp(file.buffer)
        .rotate()
        .webp({
          quality: 82,
          effort: 5,
          smartSubsample: true,
        })
        .toFile(outputPath);

      const stats = await fs.stat(outputPath);

      savedFiles[savedFiles.length - 1] = {
        filename,
        outputPath,
        size: stats.size,
        width: metadata.width,
        height: metadata.height,
      };
    }

    const baseUrl = (
      process.env.SERVER_URL ||
      `${req.protocol}://${req.get("host")}`
    ).replace(/\/$/, "");

    const images = savedFiles.map((file) => ({
      filename: file.filename,
      url: `${baseUrl}/uploads/${file.filename}`,
      size: file.size,
      width: file.width,
      height: file.height,
      format: "webp",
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
    await Promise.all(
      savedFiles.map((file) =>
        fs.unlink(file.outputPath).catch(() => {})
      )
    );

    console.error("Image upload error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to upload images.",
    });
  }
};
