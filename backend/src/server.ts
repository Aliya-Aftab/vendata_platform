import "dotenv/config";
import { createApp } from "./app";
import { connectMongo } from "./db";

async function main() {
  try {
    await connectMongo();
    const app = createApp();
    
    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
      console.log(`[Vendata API] Server initialized and running on port ${PORT}`);
    });
  } catch (error) {
    console.error("[Vendata API] Critical startup failure:", error);
    process.exit(1);
  }
}

main();