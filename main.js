
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// MOVIE SEARCH

const searchInput = document.getElementById("searchInput");
const movieCards = document.querySelectorAll(".movie-card");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    movieCards.forEach(function (card) {

        const movieName = card.querySelector("h3")
            .textContent.toLowerCase();

        if (movieName.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});
