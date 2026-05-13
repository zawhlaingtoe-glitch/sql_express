const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

router.get("/", async (req,res) => {
    const users = await User.getAll();
    res.json ({
        data: users,
        message: "success"
    });


});

router.get("/:id",async (req,res) => {
    const user = await User.findById(req.params.id);
    res.json({data: user,message: "success"})
});


router.post("/",async (req,res) => {
    const user = await User.create(req.body.name, req.body.email,req.body.password)

    res.json({
        data: user, message: "success"
    })
})


router.put("/:id",async(req,res) => {
    const user = await User.update(req.params.id, req.body.name,req.body.password)
    res.json({data: user, message: "suceess"})
});
module.exports = router;