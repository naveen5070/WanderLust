const Listing=require("../models/listing")

//Index Route
module.exports.index =async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

//New Route
module.exports.renderNewForm=(req, res) => {
    res.render("listings/new.ejs");
};

//Show Route
module.exports.showListing=async(req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({
        path:"reviews",
        populate:{
          path:"author"
      },
    })
    .populate("owner");
    if(!listing){
      req.flash("error","Listing you requested does not exist or deleted!");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing,currUser:req.user});
};


//Create Route
module.exports.createListing = async (req, res,next) => {
  let url=req.file.path;
  let filename=req.file.filename;
    const newListing = new Listing(req.body.listing);
    console.log(req.user);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    await newListing.save();
    req.flash("success","New Listing Created!");
    res.redirect("/listings");
};

//Edit Route
module.exports.rendereditForm= async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
      req.flash("error","Listing you requested does not exist or deleted!");
      return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250")
    res.render("listings/edit.ejs", { listing,originalImageUrl });
};

//Update Route
module.exports.updateListing =async (req, res) => {
  let { id } = req.params;
    if (!req.body.listing) {
      req.flash("error", "Invalid listing data!");
      return res.redirect(`/listings/${id}/edit`);
    }
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file !== "undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
    req.flash("success","Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};

//Delete Route
module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success","Listing Deleted!");
  res.redirect("/listings");
};

