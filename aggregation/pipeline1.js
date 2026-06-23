db.getCollection('products').aggregate(
  [
    {
      $group: {
        _id: '$brand',
        promedioCalificacion: {
          $avg: '$reviews.rating'
        },
        totalResenas: { $sum: 1 }
      }
    },
    { $sort: { promedioCalificacion: -1 } }
  ],
  { maxTimeMS: 60000, allowDiskUse: true }
);