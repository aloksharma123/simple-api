const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/bookdb")
  .then(() => console.log("MongoDB Connected 🚀"))
  .catch(err => console.log(err));

// Schema
const bookSchema = new mongoose.Schema({
  name: String
});

// Model
const Book = mongoose.model("Book", bookSchema);

// GET all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// GET one book
app.get("/books/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

// POST book
app.post("/books", async (req, res) => {
  const newBook = new Book({ name: req.body.name });
  await newBook.save();

  res.status(201).json({
    message: "Book added",
    book: newBook
  });
});

// DELETE book
app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.json({
    message: "Book deleted"
  });
});

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
// add a comment in index.js