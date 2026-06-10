const express = require("express");
const router =express.Router();
const{loginUser,register,getProfile}=require("../Controller/UserController")
const protect = require("../Middleware/authMiddelware");
router.post("/register",register)
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
module.exports=router