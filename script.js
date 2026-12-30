
const movies = [
    {
        id: 1,
        title: "Lost World",
        genre: "Adventure",
        year: 2026,
        rating: "8.8",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
        description: "An unforgettable adventure into a mysterious world."
    },
    {
        id: 2,
        title: "Beyond Earth",
        genre: "Sci-Fi",
        year: 2025,
        rating: "9.0",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
        description: "Explore a universe full of unexpected discoveries."
    },
    {
        id: 3,
        title: "Dark City",
        genre: "Action",
        year: 2026,
        rating: "8.5",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
        description: "A city filled with mystery and adventure."
    },
    {
        id: 4,
        title: "Night Sky",
        genre: "Drama",
        year: 2025,
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        description: "A beautiful story under the stars."
    },
    {
        id: 5,
        title: "Final Peak",
        genre: "Action",
        year: 2026,
        rating: "9.2",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500",
        description: "An incredible journey to the highest mountain."
    },
    {
        id: 6,
        title: "Space Mission",
        genre: "Sci-Fi",
        year: 2026,
        rating: "9.1",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
        description: "A daring mission across the galaxy."
    },
    {
        id: 7,
        title: "Wild Journey",
        genre: "Adventure",
        year: 2025,
        rating: "8.2",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=500",
        description: "A journey through the beauty of nature."
    },
    {
        id: 8,
        title: "Hidden Forest",
        genre: "Drama",
        year: 2025,
        rating: "8.6",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=500",
        description: "Secrets are waiting in a hidden forest."
    },
    {
        id: 9,
        title: "Golden Hour",
        genre: "Comedy",
        year: 2026,
        rating: "8.4",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
        description: "A lighthearted story of unexpected friendship."
    },
    {
        id: 10,
        title: "Desert Storm",
        genre: "Action",
        year: 2026,
        rating: "8.9",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=500",
        description: "An adventure through a mysterious desert."
    }
];

// GET SAVED FAVOURITES
function getFavorites() {
    return JSON.parse(localStorage.getItem("streamFavorites") || "[]");
}

// CREATE MOVIE CARD
function createCard(movie) {
    const isFavorite = getFavorites().includes(movie.id);

    return `
        <div class="movie-card">
            <img src="${movie.image}" alt="${movie.title}">

            <div class="movie-info">
                <h3>${movie.title}</h3>

                <p>★ ${movie.rating} | ${movie.year} | ${movie.genre}</p>

                <div class="card-actions">
                    <button onclick="showMovieById(${movie.id})">
                        ▶ Details
                    </button>

                    <button onclick="toggleFavorite(${movie.id})">
                        ${isFavorite ? "❤️ Saved" : "♡ My List"}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// DISPLAY MOVIES
function displayMovies(list, elementId) {
    const container = document.getElementById(elementId);

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "<p>No movies found.</p>";
        return;
    }

    container.innerHTML = list.map(createCard).join("");
}

// INITIAL DISPLAY
function loadMovies() {
    displayMovies(movies.slice(0, 5), "trendingMovies");
    displayMovies(movies, "allMovies");
    displayFavorites();
}


function searchMovies() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const query = input.value.trim();

    // If user searches from another page,
    // open the Movies page with the search query.
    if (!document.getElementById("allMovies")) {
        window.location.href =
            "movies.html?q=" + encodeURIComponent(query);
        return;
    }

    const results = movies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.toLowerCase().includes(query.toLowerCase())
    );

    displayMovies(results, "allMovies");

    const message = document.getElementById("searchMessage");

    if (message) {
        message.textContent = query
            ? `${results.length} movies found`
            : "Showing all movies";
    }
}


// LIVE SEARCH
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", searchMovies);
}

// GENRE FILTER
function filterGenre() {
    const genre = document.getElementById("genreFilter").value;

    const results = genre === "All"
        ? movies
        : movies.filter(movie => movie.genre === genre);

    displayMovies(results, "allMovies");
}

// ADD OR REMOVE FAVOURITE
function toggleFavorite(id) {
    let favorites = getFavorites();

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "streamFavorites",
        JSON.stringify(favorites)
    );

    loadMovies();
}

// DISPLAY FAVOURITES
function displayFavorites() {
    const favorites = getFavorites();

    const savedMovies = movies.filter(movie =>
        favorites.includes(movie.id)
    );

    displayMovies(savedMovies, "favoriteMovies");
}

// MOVIE DETAILS
function showMovieById(id) {
    const movie = movies.find(item => item.id === id);

    if (movie) showMovie(movie.title);
}

function showMovie(title) {
    const movie = movies.find(item => item.title === title);

    const modal = document.getElementById("movieModal");

    if (!modal) {
        alert("Featured movie: " + title);
        return;
    }

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalDescription").textContent =
        movie ? movie.description : "Discover this featured adventure.";

    document.getElementById("modalMeta").textContent =
        movie
            ? `★ ${movie.rating} | ${movie.year} | ${movie.genre}`
            : "StreamFlix Original";

    modal.style.display = "flex";
}

function closeMovie() {
    document.getElementById("movieModal").style.display = "none";
}

// SHOW / HIDE PASSWORD
function togglePassword(id, button) {
    const field = document.getElementById(id);

    if (field.type === "password") {
        field.type = "text";
        button.textContent = "Hide";
    } else {
        field.type = "password";
        button.textContent = "Show";
    }
}

// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;
        const message = document.getElementById("signupMessage");

        if (password.length < 6) {
            message.textContent = "Password must have at least 6 characters.";
            return;
        }

        const accounts = JSON.parse(
            localStorage.getItem("streamAccounts") || "[]"
        );

        const exists = accounts.some(account => account.email === email);

        if (exists) {
            message.textContent = "This email already has a demo account.";
            return;
        }

        accounts.push({ name, email, password });

        localStorage.setItem("streamAccounts", JSON.stringify(accounts));

        message.style.color = "#4ade80";
        message.textContent = "Account created! Redirecting to login...";

        signupForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const accounts = JSON.parse(
            localStorage.getItem("streamAccounts") || "[]"
        );

        const account = accounts.find(item =>
            item.email === email && item.password === password
        );

        if (account) {
            sessionStorage.setItem("streamUser", JSON.stringify({
                name: account.name,
                email: account.email
            }));

            message.style.color = "#4ade80";
            message.textContent = "Login successful!";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 800);
        } else {
            message.style.color = "#ff7777";
            message.textContent = "Invalid email or password.";
        }
    });
}

// UPDATE NAVIGATION AFTER LOGIN
function updateAccount() {
    const link = document.getElementById("accountLink");
    const user = JSON.parse(sessionStorage.getItem("streamUser") || "null");

    if (link && user) {
        link.textContent = "Hi, " + user.name;
        link.href = "#home";
    }
}

// START APP
loadMovies();
updateAccount();
