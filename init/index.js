const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = process.env.ATLASDB_URL; // .env wala naam likho

const initDB = async () => {
    const owner = await User.findOne();
    if (!owner) {
        console.log("Pehle live site par signup karo, phir dobara chalao");
        return;
    }

    await Listing.deleteMany({});
    const listings = initData.data.map((obj) => ({
        ...obj,
        owner: owner._id,
        image: { url: obj.image, filename: "listingimage" },
    }));
    await Listing.insertMany(listings);
    console.log(`${listings.length} listings added, owner: ${owner.username}`);
};

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected");
    await initDB();
    await mongoose.disconnect();
}

main().catch((err) => console.log(err));