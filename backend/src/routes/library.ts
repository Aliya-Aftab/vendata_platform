import { Router } from "express";
import { AuthedRequest, requireAuth } from "../middleware/requireAuth";
import mongoose, { Types } from "mongoose";
import { Order } from "../models/Order";
import { Product } from "../models/Product";
import { ImageAsset } from "../models/ImageAsset";

export const libraryRouter = Router();
libraryRouter.use(requireAuth);

function toAttachmentUrl(secureUrl: string) {
  return secureUrl.includes("/upload/")
    ? secureUrl.replace("/upload/", "/upload/fl_attachment/")
    : secureUrl;
}

libraryRouter.get("/", async (req: AuthedRequest, res) => {
  try {
    const buyerId = new Types.ObjectId(req.user!.id);
    
    const items = await Order.aggregate([
      { $match: { buyerId, status: "paid" } },
      { $sort: { paidAt: -1, createdAt: -1 } },

      {
        $lookup: {
          from: Product.collection.name,
          localField: "productId",
          foreignField: "_id",
          as: "p",
        },
      },
      {
        $unwind: "$p",
      },
      {
        $project: {
          _id: 0,
          productId: { $toString: "$p._id" },
          title: "$p.title",
          price: "$p.price",
          currency: "$p.currency",
          paidAt: 1,
        },
      },
    ]);

    return res.json({ ok: true, items });
  } catch (e) {
    console.error("[Vendata Secure Library] Vault retrieval error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error accessing digital vault.",
    });
  }
});

libraryRouter.get("/:productId/assets", async (req: AuthedRequest, res) => {
  try {
    const buyerId = new Types.ObjectId(req.user!.id);
    const extractProductId = String(req.params.productId || "");

    if (!mongoose.isValidObjectId(extractProductId)) {
      return res.status(400).json({ ok: false, error: "Invalid Asset ID structure." });
    }

    const productId = new Types.ObjectId(extractProductId);

    const paid = await Order.exists({ buyerId, productId, status: "paid" });
    if (!paid) {
      console.warn(`[Vendata Security] Unauthorized access attempt to asset ${productId} by user ${buyerId}`);
      return res
        .status(403)
        .json({ ok: false, error: "Access Denied: Product not purchased or payment pending." });
    }

    const assets = await ImageAsset.find({ productId })
      .sort({ orderIndex: 1 })
      .select({
        "cloudinary.secureUrl": 1,
        "meta.width": 1,
        "meta.height": 1,
        orderIndex: 1,
      })
      .lean();

    return res.json({
      ok: true,
      assets: assets.map((asset: any) => ({
        _id: String(asset._id),
        secureUrl: asset.cloudinary.secureUrl,
        width: asset.meta.width,
        height: asset.meta.height,
        orderIndex: asset.orderIndex,
      })),
    });
  } catch (e) {
    console.error("[Vendata Secure Library] Content delivery error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error during secure content delivery.",
    });
  }
});

libraryRouter.get(
  "/assets/:assetId/download",
  async (req: AuthedRequest, res) => {
    try {
      const buyerId = new Types.ObjectId(req.user!.id);
      const extractAssetId = String(req.params.assetId || "");

      if (!mongoose.isValidObjectId(extractAssetId)) {
        return res.status(400).json({ ok: false, error: "Invalid File ID structure." });
      }

      const asset = await ImageAsset.findById(extractAssetId)
        .select({ productId: 1, "cloudinary.secureUrl": 1 })
        .lean();

      if (!asset) {
        return res.status(404).json({ ok: false, error: "Target file not found in storage." });
      }

      const paid = await Order.exists({
        buyerId,
        productId: asset.productId,
        status: "paid",
      });
      
      if (!paid) {
        return res.status(403).json({
          ok: false,
          error: "Access Denied: File requires active purchase validation.",
        });
      }
      
      console.log(`[Vendata Secure Library] Initiating authorized download for file ${extractAssetId}`);
      return res.redirect(
        toAttachmentUrl(String((asset as any).cloudinary.secureUrl))
      );
    } catch (e) {
      console.error("[Vendata Secure Library] Download pipeline error:", e);
      res.status(500).json({
        ok: false,
        error: "Internal server error initializing download stream.",
      });
    }
  }
);