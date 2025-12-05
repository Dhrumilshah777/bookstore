const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: String,
    authorName: String,
    publisher: String,
    date: Date,
    genre: String,
    description: String,
    price: Number,
    image: String
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
