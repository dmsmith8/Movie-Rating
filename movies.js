const movieInfo = document.getElementById("movie-info");

// Define the Movie class
class movie {
  #title;
  #cast;
  #desc;
  #rate;
  constructor(movieTitle, movieCast, movieDesc, movieRate) {
    this.#title = movieTitle;
    this.#cast = movieCast;
    this.#desc = movieDesc;
    this.#rate = movieRate;
  }
  updateRating(newRate) {
     this.#rate = newRate;
  }
  displayInfo() {
    movieInfo.innerHTML += "<p>" + this.#title + "</p>";
    movieInfo.innerHTML += "<p>" + this.#cast + "</p>";
    movieInfo.innerHTML += "<p>" + this.#desc + "</p>";
    movieInfo.innerHTML += "<p>" + this.#rate + "/10" + "</p>";
  }
  getTitle() {
    return this.#title;
  }
}

const bullDurham = new movie("Bull Durham", ["Kevin Cosner", " Other dude", " Woman"], 
"Baseball movie about superstitions & other violence", 8);
const bullDurham2 = new movie("Bull Burham 2", ["Kevin Cosner", " Other dude", " Woman"], 
"Baseball movie about superstitions & other violence", 4);

let movies = [];
movies[0] = bullDurham;
movies[1] = bullDurham2;

console.log(bullDurham);
bullDurham.displayInfo();
bullDurham2.displayInfo();
updateMovieRating(bullDurham, 5);
updateMovieRating(bullDurham2, 3);
movieInfo.innerHTML += "<br>";
movieInfo.innerHTML += "<h2>" + "New Rating:" + "</h2>";


function updateMovieRating(title, newRating) {
  for (let i=0; i < movies.length; i++) {
    if (title == movies[i].getTitle()) {
      movies[i].updateRating(newRating);
    } 
  }
}

updateMovieRating("Bull Durham", 25);
updateMovieRating("Bull Burham 2", 32);
bullDurham.displayInfo();
bullDurham2.displayInfo();
// title, cast, description, rating

// Method to update the rating of the movie

// Method to display the movie's information


// Test your implementation

// Display the initial information of the movie

// Update the rating of the movie

// Display the updated information of the movie