const express = require("express")
const mongoose = require("mongoose") 
const bcrypt = require("bcrypt") 
const jwt = require("jsonwebtoken") 
const bodyParser = require("body-parser");
const router = express.Router()
const user = require("../models/authModel")

// signup
router.post("/signup",async (req,res)=>{
    const {name,email,password} = req.body
    // check weather the lkogin is not already account
    try {
        const existinguser = await user.findOne({email})
        if(existinguser) return res.status(400).send("you have already an accont")
 
        const hashPassword = await bcrypt.hash(password, 10)
        // add new user in database
        const newuser = await user.create({name, email, password:hashPassword})
         res.status(201).json({ message: "User created successfully, Login now" });

    } catch (error) {
        res.status(500).send("Server error during signup");
    }
})


// login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const loggeduser = await user.findOne({ email });
        if (!loggeduser) return res.status(400).send("you do not have account, signup first");

        const ismatched = await bcrypt.compare(password, loggeduser.password);
        if (!ismatched) return res.status(400).send("invalid email or password");

        // Token generate
        const token = jwt.sign({ id: loggeduser._id }, "mysecretkey", { expiresIn: "1h" });

        res.json({ message: "Login successful", token });
    } catch (error) {
        res.status(500).send("have an issue in login: " + error.message);
    }
});

module.exports = router; 