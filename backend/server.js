const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
// Creates/uses DB `books` automatically on first write.
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/books";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Model
const Book = require("./models/Book");

// Routes

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    dbName: mongoose.connection?.name,
    host: mongoose.connection?.host,
    port: mongoose.connection?.port,
  });
});

// Get all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Add book
app.post("/books", async (req, res) => {
  const newBook = new Book(req.body);
  await newBook.save();
  res.json(newBook);
});

// Delete book
app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Update book
app.put("/books/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));