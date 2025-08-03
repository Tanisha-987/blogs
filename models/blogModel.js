const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    description: { type: String, required: true },
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: [true, "User is required"]
    },
    image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);
