const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: { type: String, required: true }, // fixed spelling
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  otp: { type: String, required: true },
  blogs: [
    {
      type: mongoose.Types.ObjectId,
      ref: "Blog"
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
