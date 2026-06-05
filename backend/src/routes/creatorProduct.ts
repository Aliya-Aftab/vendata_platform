import { Router } from "express";
import { AuthedRequest, requireAuth } from "../middleware/requireAuth";
import { ensureUniqueSlug, toSlug } from "../utils/slug";
import { Product } from "../models/Product";
import mongoose from "mongoose";
import { User } from "../models/User";
import { ImageAsset } from "../models/ImageAsset";

// IMPORTS FOR FILE UPLOAD
import multer from "multer";
import { v2 as cloudinary } from "cloudinary"; 
// Note: Ensure Cloudinary is configured.might need to import specific config from "../lib/cloudinary" instead if you set it up there.

export const creatorProductRouter = Router();
creatorProductRouter.use(requireAuth);

//  Configure Multer to hold the uploaded file in memory temporarily (Max 50MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

async function loadOwnProduct(req: AuthedRequest) {
  const productId = req.params.productId;

  if (!mongoose.isValidObjectId(productId)) {
    return {
      product: null,
      error: "Invalid digital asset ID structure.",
    };
  }

  const product = await Product.findById(productId);
  if (!product) {
    return {
      product: null,
      error: "Digital asset not found in database.",
    };
  }

  if (String(product?.creatorId) !== req.user!.id) {
    return {
      product: null,
      error: "Unauthorized: You do not have ownership of this asset.",
    };
  }

  return {
    product,
    error: null,
  };
}

creatorProductRouter.post("/", async (req: AuthedRequest, res) => {
  try {
    const { title, price } = req.body ?? {};

    if (!title || typeof price !== "number") {
      return res.status(400).json({
        ok: false,
        error: "Missing parameters: Title and Price are required.",
      });
    }

    const baseSlug = toSlug(String(title));
    const slug = await ensureUniqueSlug(baseSlug, async (s) => {
      const count = await Product.countDocuments({ slug: s });
      return count > 0;
    });

    const creatorId = new mongoose.Types.ObjectId(req.user!.id);

    const product = await Product.create({
      creatorId,
      title: String(title),
      description: "",
      price: Number(price),
      currency: "INR",
      visibility: "draft",
      slug,
      coverImageAssetId: null,
      stats: {
        assetCount: 0,
        soldCount: 0,
      },
    });

    await User.updateOne(
      {
        _id: creatorId,
        isCreator: false,
      },
      {
        $set: { isCreator: true },
      }
    );

    console.log(`[Vendata Content] Vendor ${creatorId} initialized new asset draft: ${slug}`);
    return res.json({ ok: true, product });
  } catch (e) {
    console.error("[Vendata Content] Draft creation error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error during draft initialization.",
    });
  }
});

creatorProductRouter.get("/", async (req: AuthedRequest, res) => {
  try {
    const products = await Product.find({ creatorId: req.user!.id })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ ok: true, products });
  } catch (e) {
    console.error("[Vendata Content] Product retrieval error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error retrieving assets.",
    });
  }
});

creatorProductRouter.get("/:productId", async (req: AuthedRequest, res) => {
  try {
    const { product } = await loadOwnProduct(req);

    if (!product) {
      return res.status(400).json({
        ok: false,
        error: "Invalid asset ID or insufficient permissions.",
      });
    }

    return res.json({ ok: true, product });
  } catch (e) {
    console.error("[Vendata Content] Single product fetch error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error retrieving asset details.",
    });
  }
});

creatorProductRouter.patch("/:productId", async (req: AuthedRequest, res) => {
  try {
    const { product, error } = await loadOwnProduct(req);
    if (!product) {
      return res.status(400).json({
        ok: false,
        error: "Invalid asset ID or insufficient permissions.",
      });
    }

    const { title, description, price } = req.body ?? {};

    if (typeof title === "string" && title.trim()) {
      product.title = title.trim();

      const baseSlug = toSlug(product.title);
      const slug = await ensureUniqueSlug(baseSlug, async (s) => {
        const existing = await Product.findOne({ slug: s }).lean();
        if (!existing) return false;
        return String(existing._id) !== String(product._id);
      });

      product.slug = slug;
    }

    if (typeof description === "string" && description.trim()) {
      product.description = description.trim();
    }

    if (typeof price === "number") {
      product.price = price;
    }

    await product.save();
    console.log(`[Vendata Content] Vendor updated asset configuration for ${product._id}`);
    return res.json({ ok: true, product });
  } catch (e) {
    console.error("[Vendata Content] Product patch error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error during asset update.",
    });
  }
});

creatorProductRouter.patch(
  "/:productId/cover",
  async (req: AuthedRequest, res) => {
    try {
      const { product } = await loadOwnProduct(req);
      if (!product) {
        return res.status(400).json({
          ok: false,
          error: "Invalid asset ID or insufficient permissions.",
        });
      }

      const imageAssetId = String(req.body?.imageAssetId || "");

      if (!mongoose.isValidObjectId(imageAssetId)) {
        return res.status(400).json({
          ok: false,
          error: "Valid Cover Image Asset ID required.",
        });
      }

      const asset = await ImageAsset.findById(imageAssetId).lean();

      if (!asset) {
        return res.status(404).json({
          ok: false,
          error: "Cover asset not found in storage.",
        });
      }

      if (
        String(asset.productId) !== String(product._id) ||
        String(asset.creatorId) !== req.user!.id
      ) {
        return res.status(403).json({
          ok: false,
          error: "Forbidden: Cross-asset cover assignment attempt.",
        });
      }

      product.coverImageAssetId = new mongoose.Types.ObjectId(imageAssetId);
      await product.save();
      return res.json({ ok: true, product });
    } catch (e) {
      console.error("[Vendata Content] Cover update error:", e);
      res.status(500).json({
        ok: false,
        error: "Internal server error assigning cover asset.",
      });
    }
  }
);

creatorProductRouter.patch(
  "/:productId/publish",
  async (req: AuthedRequest, res) => {
    try {
      const { product } = await loadOwnProduct(req);
      if (!product) {
        return res.status(400).json({
          ok: false,
          error: "Invalid asset ID or insufficient permissions.",
        });
      }

      const assetCount = await ImageAsset.countDocuments({
        productId: product._id,
      });

      if (assetCount === 0) {
        return res.status(400).json({
          ok: false,
          error: "Publishing failed: At least 1 digital file must be attached.",
        });
      }

      product.visibility = "published";
      product.stats.assetCount = assetCount;
      await product.save();
      
      console.log(`[Vendata Content] Asset ${product._id} moved to PUBLISHED state.`);
      return res.json({ ok: true, product });
    } catch (e) {
      console.error("[Vendata Content] Publish transition error:", e);
      res.status(500).json({
        ok: false,
        error: "Internal server error during publish workflow.",
      });
    }
  }
);

// NEW: MANUAL FILE UPLOAD ROUTE
creatorProductRouter.post(
  "/:productId/assets/upload",
  upload.single("file"), // Multer middleware intercepts the file here
  async (req: AuthedRequest, res) => {
    try {
      // 1. Verify ownership using existing helper
      const { product, error } = await loadOwnProduct(req);
      if (!product) {
        return res.status(403).json({ ok: false, error });
      }

      const file = req.file;
      if (!file) {
        return res.status(400).json({ ok: false, error: "No file was uploaded." });
      }

      // 2. Stream the file directly from memory to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: `vendata/products/${product._id}`,
            resource_type: "auto", // Allows PDFs, ZIPs, Videos, and Images
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(file.buffer);
      });

      // 3. Save the record in database using the strict schema
      const resultData = uploadResult as any;
      
      const newAsset = await ImageAsset.create({
        creatorId: new mongoose.Types.ObjectId(req.user!.id),
        productId: product._id,
        // Assuming orderIndex should just be 0 for now, or could count existing assets
        orderIndex: 0, 
        
        // Mongoose demands these be nested under 'cloudinary'
        cloudinary: {
          publicId: resultData.public_id,
          secureUrl: resultData.secure_url,
          folder: `vendata/products/${product._id}`,
        },
        
        // Mongoose demands these be nested under 'meta'
        meta: {
          filename: file.originalname,
          contentType: file.mimetype,
          sizeBytes: resultData.bytes || file.size,
          // If it's a PDF/ZIP, width/height won't exist, so default to 0 to satisfy Mongoose
          width: resultData.width || 0,
          height: resultData.height || 0,
        },
        
        // Mongoose demands this, even for manual uploads
        source: {
          sourceUrl: "manual_upload",
        }
      });

      console.log(`[Vendata Content] Vendor ${req.user!.id} uploaded new file to asset ${product._id}`);
      
      return res.status(200).json({ ok: true, asset: newAsset });
      
    } catch (e) {
      console.error("[Vendata Content] Manual upload error:", e);
      return res.status(500).json({ 
        ok: false, 
        error: "Internal server error during file upload to cloud." 
      });
    }
  }
);