const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const sendMail = require("../config/nodemailer");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.Signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const newUser = new User({ username, email, password: hashedPassword, otp });
    await newUser.save();

    await sendMail(email, "Welcome! OTP Verification", `Hi ${username}, your OTP is ${otp}`);

    return res.status(201).json({
      success: true,
      message: "User created successfully. OTP sent.",
      email
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ success: false, message: "Signup failed" });
  }
};


exports.VerifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ success: false, message: "All fields are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (user.otp !== otp) return res.status(400).json({ success: false, message: "OTP does not match" });

    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    console.error("OTP error:", error);
    return res.status(500).json({ success: false, message: "OTP verification failed" });
  }
};

exports.Login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) return res.status(400).json({ success: false, message: "All fields required" });

    // Can login using username or email
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    });

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ success: false, message: "Incorrect password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    return res.status(200).json({ success: true, message: "Login successful", token, user });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Login failed" });
  }
};

exports.GetUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("blogs");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
};





// xxxxx	Header	    Batata hai token ka type aur algo
// yyyyy	Payload	    Actual user data (ID, email, etc)
// zzzzz	Signature	Token ki authenticity verify karta
