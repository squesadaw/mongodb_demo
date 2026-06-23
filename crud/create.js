db.getCollection("products").insertOne({
  name: "Echo Mini",
  brand: "Amazon",
  primaryCategories: "Electronics",
  reviews: {
    rating: 5,
    title: "Excellent product",
    text: "Easy to install and very useful.",
    username: "Grupo4Demo"
  }
});