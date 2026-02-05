const params = new URLSearchParams(window.location.search);
const movieName = params.get("movie");

const movie = movies.find(m => m.title === movieName);

if (movie) {
  document.getElementById("movieTitle").innerText = movie.title;
  document.getElementById("movieName").innerText = movie.title;
  document.getElementById("movieInfo").innerText =
    movie.language + " | " + movie.genre;

  document.getElementById("posterBox").innerText = movie.title;
  document.getElementById("trailerFrame").src = movie.trailer;
}
