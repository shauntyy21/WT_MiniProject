const API = "http://localhost:5000/books";

let allBooks = [];
let currentGenre = "All";
let currentAvailability = "All";

window.onload = loadBooks;

async function loadBooks() {
  const res = await fetch(API);
  allBooks = await res.json();
  applyFilters();
}

function displayBooks(books) {
  const list = document.getElementById("bookList");
  list.innerHTML = "";

  books.forEach(book => {
    list.innerHTML += `
  <tr onclick="openDetails('${book._id}')" style="cursor:pointer;">
    <td>
      <div class="book-cell">
        <img src="https://cdn-icons-png.flaticon.com/512/29/29302.png">
        <div>
          <div class="book-title">${book.title}</div>
          <div class="book-desc">${book.description || ""}</div>
        </div>
      </div>
    </td>

    <td>${book.author}</td>

    <td>
      <span class="badge">${book.genre}</span>
    </td>

    <td>
      <span class="status">Available</span>
    </td>

    <td>
      <button class="action-btn"
        onclick="event.stopPropagation(); deleteBook('${book._id}')">
        🗑
      </button>
    </td>
  </tr>
`;
  });
}

// Search books
function searchBooks() {
  const query = document.getElementById("search").value.toLowerCase();

  const filtered = allBooks.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );

  displayBooks(filtered);
}

function openDetails(id) {
  window.location.href = `details.html?id=${id}`;
}
// Add book
async function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const genre = document.getElementById("genre").value;
  const description = document.getElementById("description").value;
    console.log("Selected genre:", genre);
  if (!title || !author) {
    alert("Fill required fields");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, genre, description })
  });

  loadBooks();
}

// Delete book
async function deleteBook(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadBooks();
}
function showForm() {
  document.getElementById("modal").classList.remove("hidden");
}

function closeForm() {
  document.getElementById("modal").classList.add("hidden");
}
function applyFilters() {
  let filtered = [...allBooks];

  // Genre filter
  if (currentGenre !== "All") {
    filtered = filtered.filter(b => b.genre === currentGenre);
  }

  // Availability (for now everything = Available)
  if (currentAvailability !== "All") {
    filtered = filtered.filter(() => true);
  }

  displayBooks(filtered);
}

function setGenre(genre, btn) {
  currentGenre = genre;

  // Remove active from all buttons
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.remove("active");
  });

  // Add active to clicked button
  btn.classList.add("active");

  applyFilters();
}