
// const Listing = require("../models/listing"); 


// module.exports.index = async (req, res) => { 
//     const allListings = await Listing.find({})
//     res.render ("listings/index.ejs", {allListings});
// };


// module.exports.renderNewForm = (req, res) => {
//     res.render("listings/new.ejs");
// };


// module.exports.showListing = async (req, res) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id)
//         .populate({ 
//             path: "review", 
//             populate: { path: "author"}})
//         .populate("owner");
//     if(!listing) {
//         req.flash("error", "listing you requested for does not exist")
//         res.redirect("/listings");
//     }
//     console.log(listing);
//     res.render("listings/show.ejs", { listing });
// };


// module.exports.createListing = async (req, res, next) => {
//     let url = req.file.path;
//     let filename = req.file.filename;

//     const newListing = new Listing( req.body.listing);
//     newListing.owner = req.user._id;
//     newListing.image = { url, filename };
//     await newListing.save();
//     res.redirect("/listings");
// };


// module.exports.renderEditForm = async (req, res ) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id);
//     if(!listing) {
//         req.flash("error", "listing you requested for does not exist")
//         res.redirect("/listings");
//     }
 
//     let originalImageUrl = listing.image.url; 
//         originalImageUrl= originalImageUrl.replace("upload", "/upload/w_250")
//         res.render("listings/edit.ejs", { listing, originalImageUrl });
// };


// module.exports.updateListing = async (req, res) => {
//     let {id} = req.params;
//     let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

//     if(typeof req.file !== "undefined") {
//         let url = req.file.path; 
//         let filename = req.file.filename;  
//         listing.image = { url, filename }; 
//         await listing.save();    
//     }
//     req.flash("success","Listing Updated!!");
//     res.redirect(`/listings/${id}`);
// };


// module.exports.destroyListing = async (req, res) => {
//     let {id} = req.params;
//     let deletedListing = await Listing.findByIdAndDelete(id);
//     console.log(deletedListing);
//     req.flash("success", "listing deleted");
//     res.redirect("/listings");
// };
const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");

// INDEX - show all listings
module.exports.index = async (req, res, next) => {
    try {
        const { search, category } = req.query;
        let query = {};
        
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } }
            ];
        }
        
        if (category) {
            query.category = category;
        }

        const allListings = await Listing.find(query);
        
        if (search && allListings.length === 0) {
            req.flash("error", "No listings found matching your search!");
            return res.redirect("/listings");
        }
        
        res.render("listings/index.ejs", { allListings });
    } catch (err) {
        next(err);
    }
};

// RENDER NEW FORM
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// SHOW LISTING
module.exports.showListing = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id)
            .populate({
                path: "review",
                populate: { path: "author" }
            })
            .populate("owner");

        if (!listing) {
            req.flash("error", "Listing you requested does not exist");
            return res.redirect("/listings");
        }
        res.render("listings/show.ejs", { listing });
    } catch (err) {
        next(err);
    }
};

// CREATE LISTING
module.exports.createListing = async (req, res, next) => {
    try {
        const { listing } = req.body;
        const newListing = new Listing(listing);
        newListing.owner = req.user?._id;

        // Add image if uploaded
        if (req.file) {
            let url = req.file.path;
            const filename = req.file.filename;
            if (!process.env.CLOUD_API_KEY) {
                url = `/uploads/${filename}`;
            }
            newListing.image = { url, filename };
        }

        await newListing.save();
        req.flash("success", "Listing created successfully!");
        res.redirect(`/listings/${newListing._id}`);
    } catch (err) {
        next(err);
    }
};

// RENDER EDIT FORM
module.exports.renderEditForm = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id);
        if (!listing) {
            req.flash("error", "Listing does not exist");
            return res.redirect("/listings");
        }
        let originalImageUrl = listing.image?.url || "";
        if (originalImageUrl && originalImageUrl.includes("cloudinary")) {
            originalImageUrl = originalImageUrl.replace("upload", "/upload/w_250");
        }
        res.render("listings/edit.ejs", { listing, originalImageUrl });
    } catch (err) {
        next(err);
    }
};

// UPDATE LISTING
module.exports.updateListing = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

        if (req.file) {
            let url = req.file.path;
            const filename = req.file.filename;
            if (!process.env.CLOUD_API_KEY) {
                url = `/uploads/${filename}`;
            }
            listing.image = { url, filename };
            await listing.save();
        }

        req.flash("success", "Listing updated successfully!");
        res.redirect(`/listings/${id}`);
    } catch (err) {
        next(err);
    }
};

// DELETE LISTING
module.exports.destroyListing = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedListing = await Listing.findByIdAndDelete(id);
        if (deletedListing) {
            req.flash("success", "Listing deleted");
        }
        res.redirect("/listings");
    } catch (err) {
        next(err);
    }
};
