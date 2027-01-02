
/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}


/* ADD MOVIES TO MY LIST */

function addToList(id, name, category, image) {

    let movies = JSON.parse(
        localStorage.getItem("streamflixList") || "[]"
    );

    let exists = movies.some(movie => movie.id === id);

    if (exists) {
        alert("This movie is already in your list!");
        return;
    }

    movies.push({
        id: id,
        name: name,
        category: category,
        image: image
    });

    localStorage.setItem(
        "streamflixList",
        JSON.stringify(movies)
    );

    alert(name + " added to My List!");
}


/* DISPLAY MY LIST */

const myListContainer =
    document.getElementById("myListContainer");

const emptyList =
    document.getElementById("emptyList");

function displayMyList() {

    if (!myListContainer) return;

    let movies = JSON.parse(
        localStorage.getItem("streamflixList") || "[]"
    );

    myListContainer.innerHTML = "";

    if (movies.length === 0) {
        emptyList.style.display = "block";
        return;
    }

    emptyList.style.display = "none";

    movies.forEach(movie => {

        let card = document.createElement("div");
        card.className = "movie-card";

        let image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.name;

        let info = document.createElement("div");
        info.className = "movie-info";

        let title = document.createElement("h3");
        title.textContent = movie.name;

        let category = document.createElement("p");
        category.textContent = movie.category;

        let removeButton = document.createElement("button");
        removeButton.className = "add-btn";
        removeButton.textContent = "Remove from List";

        removeButton.addEventListener("click", function () {
            removeFromList(movie.id);
        });

        info.append(title, category, removeButton);
        card.append(image, info);

        myListContainer.appendChild(card);

    });
}


/* REMOVE MOVIE */

function removeFromList(id) {

    let movies = JSON.parse(
        localStorage.getItem("streamflixList") || "[]"
    );

    movies = movies.filter(movie => movie.id !== id);

    localStorage.setItem(
        "streamflixList",
        JSON.stringify(movies)
    );

    displayMyList();
}


/* DEMO LOGIN */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value;

        document.getElementById("loginMessage").textContent =
            "Demo sign-in successful! Welcome to StreamFlix, " + email;

        document.getElementById("loginMessage").style.color =
            "#4ade80";

    });

}


/* INITIALIZE */

displayMyList();

/* MOVIE SEARCH */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase();

        const movieCards = document.querySelectorAll(".movie-card");

        movieCards.forEach(card => {

            const movieName = card.querySelector("h3");

            if (movieName) {

                const name = movieName.textContent.toLowerCase();

                card.style.display = name.includes(searchText)
                    ? ""
                    : "none";
            }

        });

    });

}

