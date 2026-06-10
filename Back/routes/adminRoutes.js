const express = require("express");
const router =express.Router();
const {loginAdmin,getProfile,} = require( "../Controller/AdminController");
const protect = require("../Middleware/authMiddelware");
router.post("/login", loginAdmin);
router.get("/profile", protect, getProfile);
module.exports = router;