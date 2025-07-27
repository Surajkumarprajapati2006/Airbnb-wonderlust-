const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image:{
    url:String,
    filename:String,
  },


  // image: {
  //   filename: String,
  //   //  INITIALIZES URL SO THAT IT DOESN'T PASS THE OBJECT, HENCE RESOLVING THE ERROR
  //   url: {
  //     type: String,
  //     default:
  //       "https://media.istockphoto.com/id/625006196/photo/sunrise-on-a-tropical-island-palm-trees-on-sandy-beach.jpg?s=612x612&w=0&k=20&c=qGNG4XX4d3SNPDgLgM0GpdEtcPhyldWzQTd38KoC1X8=",
  //     set: (v) =>
  //       v === ""
  //         ? "https://media.istockphoto.com/id/625006196/photo/sunrise-on-a-tropical-island-palm-trees-on-sandy-beach.jpg?s=612x612&w=0&k=20&c=qGNG4XX4d3SNPDgLgM0GpdEtcPhyldWzQTd38KoC1X8="
  //         : v,
  //   },
  // },


  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if(listing){
    await Review.deleteMany({_id: { $in: listing.reviews }});
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;