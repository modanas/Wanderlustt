const cloudinary = require("cloudinary");
const CloudinaryStorage = require("multer-storage-cloudinary").CloudinaryStorage || require("multer-storage-cloudinary");

const multer = require("multer");
const path = require("path");
const fs = require("fs");

let storage;
const hasCloudinaryCreds = process.env.CLOUD_NAME && process.env.CLOUD_API_KEY && process.env.CLOUD_API_SECRET;

if (hasCloudinaryCreds) {
	// to attach backend with cloudinary account we are config it with .env credintials
	cloudinary.config({
		cloud_name: process.env.CLOUD_NAME,
		api_key: process.env.CLOUD_API_KEY,
		api_secret: process.env.CLOUD_API_SECRET,
	});

	// this is from npm cloudinary, only provide the folder name
	storage = new CloudinaryStorage({
		cloudinary: cloudinary,
		params: {
			folder: "wanderlust_DEV",
			allowedFormats: ["png", "jpg", "jpeg"],
		},
	});
} else {
	console.log("⚠️ Cloudinary credentials missing in .env. Falling back to local disk storage.");
	const uploadDir = path.join(__dirname, "public", "uploads");
	if (!fs.existsSync(uploadDir)) {
		fs.mkdirSync(uploadDir, { recursive: true });
	}

	storage = multer.diskStorage({
		destination: function (req, file, cb) {
			cb(null, uploadDir);
		},
		filename: function (req, file, cb) {
			const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
			cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
		}
	});
}

module.exports = {
	cloudinary,
	storage,
}; // we are using this in routes listing
