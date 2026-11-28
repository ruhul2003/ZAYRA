import "./config/env.js";
import { connectDatabase, isMongoUriConfigured } from "./config/db.js";
import { Product } from "./models/Product.js";
import { seedProducts } from "./data/seedProducts.js";

async function runSeed() {
  if (!isMongoUriConfigured()) {
    console.error(
      "[ZAYRA Seed] Cannot seed: MONGODB_URI in server/.env is still a placeholder. " +
        "Add your MongoDB Atlas URI and re-run `npm run seed`."
    );
    process.exit(1);
  }

  const connected = await connectDatabase();
  if (!connected) {
    process.exit(1);
  }

  for (const item of seedProducts) {
    await Product.findOneAndUpdate({ slug: item.slug }, item, {
      upsert: true,
      returnDocument: "after",
      setDefaultsOnInsert: true,
    });
  }

  console.log(`[ZAYRA Seed] Upserted ${seedProducts.length} ZAYRA products into MongoDB.`);
  process.exit(0);
}

runSeed();
