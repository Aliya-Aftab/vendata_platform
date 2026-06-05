import { Router } from "express";
import crypto from "crypto";
import { Order } from "../models/Order";
import { Product } from "../models/Product";

export const webhookRouter = Router();

// No `requireAuth` middleware here. Razorpay's servers do not have user cookies.
webhookRouter.post("/razorpay", async (req, res) => {
  try {
    // This is a special webhook secret from  Razorpay Dashboard, NOT from API Key Secret.
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers["x-razorpay-signature"];

    if (!webhookSecret || !signature) {
      return res.status(400).send("Missing signature or secret");
    }

    // Verify the request actually came from Razorpay
    const generatedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (generatedSignature !== signature) {
      console.error("[Vendata Webhook] ALERT: Invalid signature attempt blocked.");
      return res.status(400).send("Invalid signature");
    }

    // Process the exact event Razorpay sends
    const event = req.body.event;
    
    if (event === "payment.captured") {
      const payment = req.body.payload.payment.entity;
      const orderId = payment.order_id;

      // Update the database in the background
      const updatedOrder = await Order.findOneAndUpdate(
        { providerOrderId: orderId, status: "pending" },
        { 
          $set: { 
            status: "paid", 
            paidAt: new Date(), 
            providerPaymentId: payment.id 
          } 
        },
        { new: true }
      );

      // Increment stats if it was a new confirmation
      if (updatedOrder) {
         await Product.updateOne(
           { _id: updatedOrder.productId }, 
           { $inc: { "stats.soldCount": 1 } }
         );
         console.log(`[Vendata Webhook] Background payment verified for order: ${orderId}`);
      }
    }

    // Always return a fast 200 OK to Razorpay so they don't retry the ping
    return res.status(200).send("OK");
    
  } catch (error) {
    console.error("[Vendata Webhook] Server error:", error);
    return res.status(500).send("Webhook processing failed");
  }
});