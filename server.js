const express = require("express");
const app = express();
const database = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const blogRoutes = require("./routes/blogRoutes")

require("dotenv").config();

const cors = require("cors");
app.use(cors({
  origin: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // form-data ke liye

// DB Connection
database();

// Routes
app.use("/user", userRoutes);
app.use("/blogs", blogRoutes);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
