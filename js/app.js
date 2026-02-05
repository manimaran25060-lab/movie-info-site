const movieContainer = document.querySelector(".movie-container");
const searchInput = document.getElementById("searchInput");
const languageFilter = document.getElementById("languageFilter");
const genreFilter = document.getElementById("genreFilter");

function renderMovies(list) {
  movieContainer.innerHTML = "";

  list.forEach(function (movie) {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <div class="poster-box">${movie.title}</div>
      <div class="info">
        <h3>${movie.title}</h3>
        <p>${movie.language} | ${movie.genre}</p>
      </div>
    `;

    card.addEventListener("click", function () {
      window.location.href =
        "movie.html?movie=" + encodeURIComponent(movie.title);
    });

    movieContainer.appendChild(card);
  });
}

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const langValue = languageFilter.value;
  const genreValue = genreFilter.value;

  const filtered = movies.filter(function (movie) {
    const matchSearch = movie.title.toLowerCase().includes(searchValue);
    const matchLang = !langValue || movie.language === langValue;
    const matchGenre = !genreValue || movie.genre === genreValue;

    return matchSearch && matchLang && matchGenre;
  });

  renderMovies(filtered);
}

renderMovies(movies);

searchInput.addEventListener("keyup", applyFilters);
languageFilter.addEventListener("change", applyFilters);
genreFilter.addEventListener("change", applyFilters);
