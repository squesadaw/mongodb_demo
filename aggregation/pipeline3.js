db.getCollection('products').aggregate(
  [
    { $match: { 'reviews.rating': 5 } },
    {
      $project: {
        _id: 0,
        name: 1,
        brand: 1,
        primaryCategories: 1,
        'reviews.rating': 1,
        'reviews.title': 1
      }
    },
    { $limit: 10 }
  ],
  { maxTimeMS: 60000, allowDiskUse: true }
);