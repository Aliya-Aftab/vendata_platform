import { Router } from "express";
import { Product } from "../models/Product";
import { ImageAsset } from "../models/ImageAsset";

export const publicProductsRouter = Router();

publicProductsRouter.get("/", async (req, res) => {
  try {
    const products = await Product.aggregate([
      {
        $match: { visibility: "published" },
      },
      {
        $lookup: {
          from: ImageAsset.collection.name,
          localField: "coverImageAssetId",
          foreignField: "_id",
          as: "cover",
        },
      },
      {
        $addFields: {
          coverUrl: {
            $ifNull: [{ $first: "$cover.cloudinary.secureUrl" }, null],
          },
        },
      },
      {
        $project: {
          _id: 1,
          title: 1,
          price: 1,
          slug: 1,
          creatorId: 1,
          coverUrl: 1,
        },
      },
    ]);

    return res.json({ ok: true, products });
  } catch (e) {
    console.error("[Vendata Public API] Storefront listing error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error fetching marketplace listings.",
    });
  }
});

publicProductsRouter.get("/:id", async (req, res) => {
  try {
    const slug = String(req.params.id || "").trim();

    if (!slug) {
      return res.status(400).json({
        ok: false,
        error: "Product slug identifier required.",
      });
    }

    const products = await Product.aggregate([
      {
        $match: {
          slug,
          visibility: "published",
        },
      },
      {
        $lookup: {
          from: ImageAsset.collection.name,
          localField: "coverImageAssetId",
          foreignField: "_id",
          as: "cover",
        },
      },
      {
        $addFields: {
          coverUrl: {
            $ifNull: [{ $first: "$cover.cloudinary.secureUrl" }, null],
          },
        },
      },
      {
        $project: {
          _id: 1,
          title: 1,
          description: 1,
          price: 1,
          currency: 1,
          slug: 1,
          visibility: 1,
          stats: 1,
          coverImageAssetId: 1,
          creatorId: 1,
          coverUrl: 1,
        },
      },
    ]);

    const product = products[0];

    if (!product) {
      return res.status(404).json({ ok: false, error: "Marketplace item not found or unavailable." });
    }

    return res.json({
      ok: true,
      product,
    });
  } catch (e) {
    console.error("[Vendata Public API] Storefront item retrieval error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error fetching asset details.",
    });
  }
});