const appTitle = document.getElementById("app-title")
const movieCount = document.getElementById("movie-count")
const movieForm = document.getElementById('movie-form')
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


// PHASE 3
movieForm.addEventListener("submit", (event) => {
  // 1. Stop the browser from reloading the page
  //    Without this line, the page refreshes on every submit and you lose everything
  event.preventDefault()

  // 2. Read the movie title from the input — use .value, not getAttribute
  const title = titleInput.value

  // 3. Read the genre the same way
  const genre = genreInput.value

  // 4. Log both values to the console
  //    Type a title and genre, submit — confirm you see them in DevTools
    console.log(title)
    console.log(genre)
  // 5. At the end, reset the form so the inputs are blank for the next entry

  const movieCard = createMovieCard(title, genre) 
  movieList.appendChild(movieCard)

  movieForm.reset()
  //    .reset() clears all inputs in the form at once — no need to blank them one by one

  // 6. Don't build cards yet — that's Phase 4
})


function createMovieCard(title, genre) {
  // 1. Create the outer <li>
  //    - give it the class "movie-card"
  //    - use setAttribute to set data-genre to the genre value
    let li = document.createElement('li')
    li.classList.add('movie-card')
    li.setAttribute("data-genre", genre)  
    // 2. Create a <div> for the info section — class "movie-info"
  //    Inside it, create two <span> elements:
  //    - one with class "movie-title" — set its textContent to title
  //    - one with class "movie-genre" — set its textContent to genre (show "No genre" if empty)
  //    Append both spans into the info div
    let div = document.createElement('div')
    div.classList.add('movie-info')

    let spanOne = document.createElement('span')
    spanOne.classList.add('movie-title')
    spanOne.textContent = title;

    let spanTwo = document.createElement('span')
    spanTwo.classList.add('movie-genre')
    if(genre === '') {
        spanTwo.textContent = "No genre"
    } else {
        spanTwo.textContent = genre
    }
    div.appendChild(spanOne)
    div.appendChild(spanTwo)
  // 3. Create a <div> for the buttons — class "movie-actions"
  //    Inside it, create two <button> elements:
  //    - one with class "watch-btn" — textContent "Mark Watched"
  //    - one with class "remove-btn" — textContent "Remove"
  //    Append both buttons into the actions div
    let divBtn = document.createElement('div')
    divBtn.classList.add('movie-actions')

    let watchBtn = document.createElement('button')
    let removeBtn = document.createElement('button')

    watchBtn.classList.add('watch-btn')
    watchBtn.textContent = "Mark Watched"

    removeBtn.classList.add('remove-btn')
    removeBtn.textContent = "Remove"
    divBtn.appendChild(watchBtn)
    divBtn.appendChild(removeBtn)
  // 4. Append the info div and actions div into the <li>
    li.appendChild(div)
    li.appendChild(divBtn)
  // 5. return the card — do NOT append it here
  //    The function's job is to build and return. Appending is the caller's job.
    return li;
}
// event.target is the button that was clicked
// event.target.closest("li") walks UP the tree and returns the first <li> it finds
// This gives you the whole card, not just the button

const card = event.target.closest("li")
// Now you can do card.remove(), card.classList.toggle("watched"), etc.

movieList.addEventListener("click", (event) => {
  // 1. If the click was not on a BUTTON, return early
  //    hint: event.target.tagName === "BUTTON"
        if(event.target.tagName !== 'BUTTON') {
            return;
        }
  // 2. Get the card the button lives in
  //    hint: event.target.closest("li")
       const card =  event.target.closest("li")
  // 3. Was it the remove button?
  //    - Check: event.target.classList.contains("remove-btn")
  //    - If yes: remove the card from the DOM entirely
  //      hint: card.remove()
  //    - // TODO: call updateCount() here — Phase 6
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6
        if(event.target.classList.contains('remove-btn')) {
            card.remove()
            //updateCount()
            //applyFilter(currentFilter)
        }
  // 4. Was it the watch button?
  //    - Check: event.target.classList.contains("watch-btn")
  //    - If yes: toggle the "watched" class on the card
  //      hint: card.classList.toggle("watched")
  //    - Update the button's textContent based on the new state:
  //      if the card now has .watched → set button text to "Unmark Watched"
  //      if it no longer has .watched → set button text to "Mark Watched"
  //      hint: card.classList.contains("watched") returns true or false
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6
  if(event.target.classList.contains('watch-btn')) {
    card.classList.toggle('watched')

    if(event.target.classList.contains('watched')) {
        event.target.textContent = 'Unmark Watched'
    } else {
        event.target.textContent = 'Mark Watched'

    }

    //applyFilter(currentFilter)
  }

})