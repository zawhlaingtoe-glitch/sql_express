const express = require('express');
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/", userController.allUsers);
router.get("/login", userController.showLoginForm);
router.get("/register", userController.showRegisterForm)
router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/edit/:id", userController.showEditForm);
router.post("/update/:id", userController.update);
router.post("/delete/:id", userController.delete);

module.exports = router;