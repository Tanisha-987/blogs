const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");
const { CreateBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog } = require("../controllers/blogController");


router.post("/create", upload.single("image"),CreateBlog);
router.get("/",getAllBlogs);
router.get("/:id",getBlogById);
router.put("/update/:id", upload.single("image"),updateBlog);
router.delete("/delete/:id",deleteBlog);

module.exports = router;
