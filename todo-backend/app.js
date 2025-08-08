const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const bodyParser = require("body-parser");
const app = express();

app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }))
app.set("view engine", "ejs")

mongoose.connect("mongodb+srv://gulfam:9080765php@cluster0.pu5sdof.mongodb.net/todo?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>console.log("mongodb connected"))
.catch((err)=>console.log("there is an error: ", err))


// router impoert and use
const todoRouter = require("./routes/todoRoute");
app.use("/todo", todoRouter);

// router impoert for user and use
const userRouter = require("./routes/authRoute");
app.use("/user", userRouter);

const port = 3000
app.listen(port,()=>{
    console.log("the app is running on port: ", port);
})