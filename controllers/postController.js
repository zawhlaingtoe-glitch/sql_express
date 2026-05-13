const Post = require("../models/postModels");
const User = require("../models/userModel");
const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({
    destination: "./public/upload/",
    filename: (_req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
}).single("photo");



exports.index = async(req, res) => {
    try {


        const posts = await Post.findAll();
        console.log(posts.length)
        res.render("posts/list2", {
            posts: posts || [],
            title: "Post List"
        });
    } catch (error) {
        console.error("Error fetching posts: ", error);
        res.status(500).send("Server Error");
    }
};

exports.showCreateForm = async(_req, res) => {
    try {

        const users = await User.findAll();

        res.render("posts/create", {
            users,
            title: "Create New Post"
        });
    } catch (error) {
        console.error("Error fetching users for form: ", error);
        res.status(500).send("Server Error");
    }
};

exports.create = async(req, res) => {
    upload(req, res, async(err) => {
        if (err) {
            console.error("Error uploading photo: ", err);
            return res.status(500).send("Error uploading photo");
        }

        const { user_id, title, content } = req.body;
        const photo = req.file ? req.file.filename : null;

        try {
            await Post.create(user_id, title, content, photo);
            res.redirect("/posts");
        } catch (error) {
            console.error("Error creating post: ", error);
            res.status(500).send("Server Error");
        }
    });
};

exports.showEditForm = async(req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        console.log('posts', post)
        if (!post) {
            return res.status(404).send("Post not found")
        }
        const users = await User.findAll();
        res.render("posts/edit", {
            post,
            users,
            title: "Edit Post"
        });
    } catch (error) {
        console.error("Error fetching post: ", error);
        res.status(500).send("Server Error")
    }
};

exports.update = async(req, res) => {
    upload(req, res, async(err) => {
        if (err) {
            console.error("Error uploading photo: ", err)
            return res.status(500).send("Error uploading photo")
        }

        const { title, content, user_id, oldPhoto } = req.body;
        const photo = req.file ? req.file.filename : oldPhoto;
        try {
            await Post.update(req.params.id, title, content, photo, user_id);
            res.redirect("/posts")
        } catch (error) {
            console.error("Error updating post: ", error);
            res.status(500).send("Server Error")
        }
    })
};

exports.delete = async(req, res) => {
    try {
        await Post.delete(req.params.id);
        res.redirect("/posts")
    } catch (error) {
        console.error("Error deleting post: ", error);
        res.status(500).send("Server Error")
    }
}

exports.getAll = async(req, res) => {
    try {
        const posts = await Post.findAll();
        res.status(200).json({
            data: posts,
            message: posts.length
        })
    } catch (error) {
        console.log(error.message)
    }
}