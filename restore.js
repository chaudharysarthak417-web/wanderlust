db = db.getSiblingDB("wanderlust");
db.listings.insertOne({
  _id: ObjectId("6ac4b43f51e09759a0f55118"),
  title: "Historic Villa in Tuscany",
  description: "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
  image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  price: 2500,
  location: "Florence",
  country: "Italy"
});