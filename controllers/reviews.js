const  Listing =require("../models/listing.js");
const Review =require("../models/review.js");

//post review  route 
module.exports.createReview =async(req,res)=>{
  let listing=await Listing.findById(req.params.id);
  let newReview=new Review(req.body.review);
  newReview.author = req.user._id;
  listing.reviews.push(newReview);
  await newReview.save();
  await listing.save();
  req.flash("success","New Listing Created!");
  res.redirect(`/listings/${listing._id}`);
}

//Delete  review route 
module.exports.deleteReview =async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Listing Deleted!");
    res.redirect(`/listings/${id}`);
};