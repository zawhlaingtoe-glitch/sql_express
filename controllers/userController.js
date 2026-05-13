const User = require("../models/userModel");
const bcrypt = require('bcrypt');

exports.allUsers = async(req, res) => {
    try {
        const users = await User.findAll();
        res.render("users/index2", {
            users,
            title: "User List"
        });
    } catch (error) {
        console.error("Fetch users error:", error);
        res.status(500).send("Error fetching users");
    }
}
exports.showRegisterForm = (_, res) => {
    res.render("users/register", {
        title: "Register",
        error: null
    })
}
exports.register = async(req, res) => {
    try {
        const { name, email, password } = req.body;
        let user = await User.findByEmail(email);
        if (user) {
            return res.render("users/register", {
                title: "Register",
                error: "User already exist"
            })
        }
        let result = await User.create(name, email, password)
        if (result) {
            res.redirect("/users/login")
        }
    } catch (error) {
        console.error("Registration error:", error);
        res.render("users/register", {
            title: "Register",
            error: "Something went wrong during registration"
        });
    }
}
exports.showLoginForm = (_, res) => {
    res.render("users/login", {
        title: "Login",
        error: null
    })
}
exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;
        let user = await User.findByEmail(email);
        if (!user) {
            return res.render("users/login", {
                title: "Login",
                error: "Invalid email or password"
            });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.render("users/login", {
                title: "Login",
                error: "Invalid email or password"
            });
        }
        res.redirect("/");
    } catch (error) {
        console.error("Login error:", error);
        res.render("users/login", {
            title: "Login",
            error: "Something went wrong during login"
        });
    }
}

exports.delete = async(req, res)  => {
    try {
        const userId = req.params.id;
        await User.delete(userId);
        res.redirect("/users");
    } catch (error) {
        console.error("Delete error:", error);
        res.status(500).send("Error deleting user");
    }
}

exports.showEditForm = async(req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        console.log('user', user);
        res.render("users/edit", {
            user,
            title: "Edit User",
            error: null
        })
    } catch (error) {
        console.error("Show edit form error:", error);
        res.status(500).send("Error fetching user for edit");
    }
}

exports.update = async(req, res) => {
    try {
        const userId = req.params.id;
        const { name, email } = req.body;
        console.log('fisrt', name, email, userId);
        await User.update(userId, name, email);
        res.redirect("/users")
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).send("Error updating user");
    }
}