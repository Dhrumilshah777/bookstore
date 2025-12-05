const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const Book = require("./models/book");

const app = express();

app.set("view engine", "ejs");

app.use(express.static("uploads"));

app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

mongoose.connect("mongodb://127.0.0.1:27017/bookstore")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.get("/", async (req, res) => {
    const books = await Book.find();
    res.render("view", { books });
});

app.get("/add", (req, res) => {
    res.render("add");
});

app.post("/add", upload.single("image"), async (req, res) => {
    const book = new Book({
        title: req.body.title,
        authorName: req.body.authorName,
        publisher: req.body.publisher,
        date: req.body.date,
        genre: req.body.genre,
        description: req.body.description,
        price: req.body.price,
        image: req.file ? req.file.filename : null
    });

    await book.save();
    res.redirect("/");
});

app.get("/edit/:id", async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render("edit", { book });
});

app.post("/edit/:id", upload.single("image"), async (req, res) => {
    const updatedData = {
        title: req.body.title,
        authorName: req.body.authorName,
        publisher: req.body.publisher,
        date: req.body.date,
        genre: req.body.genre,
        description: req.body.description,
        price: req.body.price
    };

    if (req.file) {
        updatedData.image = req.file.filename;
    }

    await Book.findByIdAndUpdate(req.params.id, updatedData);
    res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

app.listen(9000, () => {
    console.log("Server running on http://localhost:9000");
});
