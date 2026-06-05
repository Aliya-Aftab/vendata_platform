import Razorpay from "razorpay";

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.warn("[Vendata Core] WARNING: Razorpay keys missing. Payment processing will fail.");
}

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "missing_key",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "missing_secret",
});

export function toSubunits(amount: number): number {
  return Math.round(amount * 100);
}