// const express = require("express");
// const router = express.Router();
// const wrapAsync = require("../utils/wrapAsync.js");
// const Listing = require("../models/listing.js");
// const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// const lisitngController = require("../controllers/listings.js");

// const multer = require("multer");
// const { storage } = require("../cloudConfig.js");
// const upload = multer({ storage });

// router
// 	.route("/")
// 	.get(wrapAsync(lisitngController.index)) //Index Route
// 	.post(
// 		//create route
// 		isLoggedIn,
// 		upload.single("listing[image]"),
// 		validateListing,
// 		wrapAsync(lisitngController.createListing)
// 	);

// //New Route
// router.get("/new", isLoggedIn, lisitngController.renderNewForm);

// router
// 	.route("/:id")
// 	.get(wrapAsync(lisitngController.showListing)) //Show route
// 	.put(
// 		//update route
// 		isLoggedIn,
// 		isOwner,
// 		upload.single("listing[image]"),
// 		validateListing,
// 		wrapAsync(lisitngController.updateListing)
// 	)
// 	.delete(
// 		//delete route
// 		isLoggedIn,
// 		isOwner,
// 		wrapAsync(lisitngController.destroyListing)
// 	);

// //Edit Route
// router.get(
// 	"/:id/edit",
// 	isLoggedIn,
// 	isOwner,
// 	wrapAsync(lisitngController.renderEditForm)
// );

// module.exports = router;


const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// INDEX & CREATE
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.createListing)
    );

// NEW FORM
router.get("/new", isLoggedIn, listingController.renderNewForm);

// SHOW, UPDATE, DELETE
router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingController.updateListing)
    )
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.destroyListing)
    );

// EDIT FORM
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
