db.getCollection('products').aggregate(
  [
    {
      $group: {
        _id: '$name',
        cantidadResenas: { $sum: 1 }
      }
    },
    { $sort: { cantidadResenas: -1 } },
    { $limit: 10 }
  ],
  { maxTimeMS: 60000, allowDiskUse: true }
);