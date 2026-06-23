db.getCollection("products").updateOne(
{
    name:"Echo Mini"
},
{
    $set:{
        "reviews.rating":4
    }
}
);