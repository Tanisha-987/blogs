const mongoose = require("mongoose")
const Blog = require("../models/blogModel");
const User = require("../models/userModel");


exports.CreateBlog = async (req, res) => {
    try {
        const { title, content, description, user } = req.body;
        const image = req.file.path.replace(/\\/g, "/");

        if (!title || !content || !description || !user) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findById(user);
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const post = new Blog({ title, content, description, user, image });

        const session = await mongoose.startSession();
        session.startTransaction();

        const newBlog = await post.save({ session });

        existingUser.blogs.push(newBlog._id);
        await existingUser.save({ session });

        await session.commitTransaction();
        session.endSession();

        await existingUser.populate("blogs"); // ✅ populate blogs after commit

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            blog: newBlog,
            userDetails: existingUser,
        });

    } catch (error) {
        console.log("Error in create post", error);
        res.status(500).json({
            success: false,
            message: "Error occurred while creating blog",
        });
    }
};


exports.updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, description } = req.body;
        const image = req.file.path

        const updateFields = { title, content, description };
        if (image) updateFields.image = image;

        const updatedBlog = await Blog.findByIdAndUpdate(id, updateFields, { new: true });

        if (!updatedBlog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json({
            message: "Blog updated successfully",
            blog: updatedBlog
        });
    } catch (error) {
        console.log("error in updateBlog", error);
        res.status(500).json({ success: false, message: "Update failed" });
    }
};


exports.deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;

        const blog = await Blog.findByIdAndDelete(id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        await User.findByIdAndUpdate(blog.user, { $pull: { blogs: id } });

        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
        console.log("error in deleteBlog", error);
        res.status(500).json({ success: false, message: "Deletion failed" });
    }
};

exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().populate("user");

        if (!blogs || blogs.length === 0) {
            return res.status(404).json({ message: "No blogs found" });
        }

        res.status(200).json({ blogs });
    } catch (error) {
        console.log("error in getAllBlogs", error);
        res.status(500).json({ success: false, message: "Fetching blogs failed" });
    }
};

exports.getBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id).populate("user");

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json({ blog });
    } catch (error) {
        console.log("error in getBlogById", error);
        res.status(500).json({ success: false, message: "Fetching blog failed" });
    }
};