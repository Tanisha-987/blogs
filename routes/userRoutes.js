const express = require("express");
const router = express.Router();
const { Signup, VerifyOTP, Login, GetUser } = require("../controllers/userController");

router.post("/signup", Signup);
router.post("/verify", VerifyOTP);
router.post("/login", Login);
router.get("/:id", GetUser);

module.exports = router;
