// routes/roomRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Room = require("../models/Room");

// Multer config for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder where images will be stored
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage: storage });

// GET all rooms
router.get("/", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ POST a new room
router.post("/", upload.array("images", 3), async (req, res) => {
  try {
    const { title, description, location, price } = req.body;

    // Extract uploaded image paths
    const imagePaths = req.files.map((file) => `/uploads/${file.filename}`);

    const room = new Room({
      title,
      description,
      location,
      price,
      images: imagePaths,
    });

    const savedRoom = await room.save();
    res.status(201).json(savedRoom);
  } catch (error) {
    console.error("Room upload failed:", error);
    res.status(500).json({ message: "Failed to post room", error });
  }
});

module.exports = router;
