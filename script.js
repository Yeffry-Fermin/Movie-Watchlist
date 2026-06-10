const appTitle = document.getElementById("app-title")
const movieCount = document.getElementById("movie-count")
const movieFornm = document.getElementById('movie-form')
const titleInput = document.getElementById('title-input')
const genreInput = document.getElementById('genre-input')
const movieList = document.getElementById('movie-list')
const clearWatchedBtn = document.getElementById('clear-watched-btn')
const filterBtns = document.querySelectorAll('filter-btn')

// Change the app title
appTitle.textContent = "My Movie Watchlist"

// Read and log the current count text
console.log("Count says:", movieCount.textContent)

// Update the count text manually (JavaScript will keep this accurate later)
movieCount.textContent = "0 movies"

//-----------------------------------------------
// .add() puts a class on the element
movieCount.classList.add("active-filter")
// Look at the browser — what changed?

// .remove() takes it off
movieCount.classList.remove("active-filter")

// .toggle() adds if missing, removes if present — one call does both
movieCount.classList.toggle("active-filter")
movieCount.classList.toggle("active-filter")

titleInput.getAttribute("value")  // → null (the HTML never had a value attribute)
titleInput.value                  // → whatever you just typed

// What is the difference between getAttribute("value") and .value on an input?
// getAttribute("value") → returns null cuz html doesnt have a value atrribute
// .value               → gives back whatever you just typed

