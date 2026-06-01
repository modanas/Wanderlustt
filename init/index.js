const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const path = require("path");

// Load .env variables from the parent directory
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const MONGO_URL = process.env.ATLAS_URL || "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
    initDB();
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const categories = ["Trending", "Rooms", "Iconic Cities", "Castles", "Mountain Views", "Camping", "Amazing Nature", "Farms", "Arctic", "Boats"];

const initDB = async () => {
  try {
    // Ensure the default admin user exists
    let adminId = "6531350a2543406980779aae";
    let existingAdmin = await User.findOne({ username: "admin" });
    if (existingAdmin) {
      adminId = existingAdmin._id;
      console.log("Existing admin user found with ID:", adminId);
    } else {
      const adminUser = new User({
        _id: adminId,
        email: "admin@wanderlust.com",
        username: "admin"
      });
      await User.register(adminUser, "admin123");
      console.log("Default admin user created successfully");
    }

    await Listing.deleteMany({});
    initData.data = initData.data.map((obj, index) => ({
      ...obj,
      owner: adminId,
      category: categories[index % categories.length]
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized successfully");
    await mongoose.disconnect();
    console.log("disconnected from DB");
  } catch (err) {
    console.error("Error seeding database:", err);
    await mongoose.disconnect();
  }
};
