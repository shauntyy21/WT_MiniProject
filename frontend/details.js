const API = "http://localhost:5000/books";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Load book from backend
async function loadBook() {
  const res = await fetch(API);
  const books = await res.json();

  const book = books.find(b => b._id === id);

  if (!book) {
    alert("Book not found");
    return;
  }

  document.getElementById("title").value = book.title;
  document.getElementById("author").value = book.author;
  document.getElementById("genre").value = book.genre || "Other";
  document.getElementById("description").value = book.description || "";
}

loadBook();

// Update book
async function updateBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const genre = document.getElementById("genre").value;
  const description = document.getElementById("description").value;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, genre, description })
  });

  alert("Book updated!");
  window.location.href = "index.html";
}