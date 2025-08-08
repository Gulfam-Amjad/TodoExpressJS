const express = require("express")
const mongoose = require("mongoose")
const router = express.Router()

const todo = require("../models/todo")

router.get("/",async (req, res)=>{
    const todos =await todo.find();
    res.json(todos) 
})

router.post("/add",async (req, res)=>{
    const add = await todo.create(req.body)
    res.json(add)
})

router.put("/update/:id",async (req, res)=>{
    const update = await todo.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.json(update)
})

router.delete("/delete/:id",async (req, res)=>{
    await todo.findByIdAndDelete(req.params.id)
    res.json({massege: "delete successfully"})
})


module.exports = router;