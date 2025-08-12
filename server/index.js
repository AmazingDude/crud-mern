require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userModel = require("./models/Users");

const app = express();

app.use(cors({ origin: "https://crud-mern-nu-six.vercel.app/" }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

app.get('/', (req, res) => {
    userModel.find({})
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.get("/getUser/:id", (req, res) => {
    const id = req.params.id;
    userModel.findById(id)
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.post("/createUser", (req, res) => {
    userModel.create(req.body)
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.put("/updateUser/:id", (req, res) => {
    const id = req.params.id;
    userModel.findByIdAndUpdate(id, { name: req.body.name, email: req.body.email, age: req.body.age })
        .then(users => res.json(users))
        .catch(err => res.json(err))
})

app.delete("/deleteUser/:id", (req, res) => {
    const id = req.params.id;
    userModel.findByIdAndDelete(id)
        .then(result => res.json(result))
        .catch(err => res.json(err))
})

app.listen(3001, () => {
    console.log("Listening to port 3001");
})