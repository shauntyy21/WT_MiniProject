const API = "http://localhost:5000/books";

async function loadDashboard() {
  const res = await fetch(API);
  const books = await res.json();

  // Total books
  document.getElementById("totalBooks").innerText = books.length;

  // Group by genre
  const genreMap = {};

  books.forEach(book => {
    const genre = book.genre || "Other";

    if (!genreMap[genre]) {
      genreMap[genre] = 0;
    }

    genreMap[genre]++;
  });

  // Display genres
const container = document.getElementById("genreStats");
container.innerHTML = "";

for (let genre in genreMap) {
  container.innerHTML += `
    <div class="genre-card">
      <h3>${genre}</h3>
      <p>${genreMap[genre]} books</p>
    </div>
  `;
}
}

loadDashboard();