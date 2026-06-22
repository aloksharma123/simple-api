const express = require("express");
const app = express();

app.use(express.json());

let books = [
  { id: 1, name: "Harry Potter" },
  { id: 2, name: "Atomic Habits" }
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// GET one book by id
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.json(book);
});

// POST new book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    name: req.body.name
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added",
    book: newBook
  });
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  books = books.filter(b => b.id != req.params.id);

  res.json({
    message: "Book deleted"
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});