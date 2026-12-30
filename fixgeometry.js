require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocoder = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

  const listings = await Listing.find({
    "geometry.coordinates.0": { $exists: false },
  });

  for (const listing of listings) {
    const res = await geocoder
      .forwardGeocode({ query: `${listing.location}, ${listing.country}`, limit: 1 })
      .send();

    const match = res.body.features[0];
    if (!match) {
      console.log("Location नहीं मिली:", listing.title);
      continue;
    }

    await Listing.updateOne({ _id: listing._id }, { geometry: match.geometry });
    console.log("Fixed:", listing.title);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.log(err);
  process.exit(1);
});