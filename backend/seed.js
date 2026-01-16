import mongoose from "mongoose";
import dotenv from "dotenv";
import Lead from "./models/Lead.js";

dotenv.config();

const statuses = ["New", "Contacted", "Converted", "Lost"];
const sources = ["Website", "Referral", "Ads"];

const seedLeads = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Lead.deleteMany();

    const leads = [];

    for (let i = 1; i <= 500; i++) {
      leads.push({
        name: `Lead ${i}`,
        email: `lead${i}@test.com`,
        phone: `90000${i}`,
        source: sources[Math.floor(Math.random() * sources.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
      });
    }

    await Lead.insertMany(leads);
    console.log("✅ 500 leads seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedLeads();
