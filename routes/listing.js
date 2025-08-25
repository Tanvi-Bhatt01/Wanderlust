const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedin,isOwner,validateListing } = require("../middleware.js");

// Controllers required
const listingController = require("../controllers/listings.js");

const multer = require('multer');
const { storage } = require("../cloudConfig.js");// Cloud config
const upload = multer({ storage })// Temporary later uploaded on cloud services

router
  .route("/")
  .get(wrapAsync(listingController.index))// Index Route.
    .post( //Create Route
      isLoggedin, validateListing,upload.single('listing[image]'),
      wrapAsync(listingController.createListing)
  );
  
//New Route
router.get(
  "/new",                         //Route
  isLoggedin,                     //Middlewares
  listingController.newListing    //Functionality
);

router
  .route("/search")
  .get(wrapAsync(listingController.searchListing));

router
  .route("/category/:category")
  .get(wrapAsync(listingController.listingCategory));

router
  .route("/:id")
  .get(  // Show Route
  wrapAsync(listingController.showListing)
  )
.put(  //Update Route
  isLoggedin, isOwner, upload.single('listing[image]'),validateListing,
  wrapAsync(listingController.updateListing)
  )
.delete(  // Delete Route
  isLoggedin,isOwner,
  wrapAsync(listingController.destroyListing)
  );

//Edit Route
router.get(
  "/:id/edit",
  isLoggedin, isOwner,
  wrapAsync(listingController.editListings)
);

module.exports = router;

//New Route
// router.get(
//   "/new",                         //Route
//   isLoggedin,                     //Middlewares
//   listingController.newListing    //Functionality
// );