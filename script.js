
// Get HTML elements
const addSongBtn = document.getElementById("add-song-btn");
const songDialog = document.getElementById("song-dialog");
const closeDialogBtn = document.getElementById("close-dialog-btn");
const cancelBtn = document.getElementById("cancel-btn");
const songForm = songDialog.querySelector("form");
const songsContainer = document.getElementById("songs-container");
const searchInput = document.getElementById("search-input");
const searchForm = searchInput.closest("form");

// Dialog title
const dialogTitle = songDialog.querySelector("h2");

// Song inputs
const titleInput = document.getElementById("song-title");
const artistInput = document.getElementById("artist");
const yearInput = document.getElementById("year");
const ratingInput = document.getElementById("rating");
const moodInput = document.getElementById("mood");
const coverInput = document.getElementById("cover");
const favoriteInput = document.getElementById("favorite");

// Navigation buttons
const allSongsBtn = document.getElementById("all-songs-btn");
const favoritesBtn = document.getElementById("favorites-btn");

// Sample songs initialization
const sampleSongs = [
    {
        id: 1,
        title: "Blinding Lights",
        artist: "The Weeknd",
        year: 2019,
        rating: 5,
        mood: "rock",
        cover: "images/blinding-lights.jpg",
        favorite: true
    },
    {
        id: 2,
        title: "Perfect",
        artist: "Ed Sheeran",
        year: 2017,
        rating: 4,
        mood: "chill",
        cover: "images/perfect.jpg",
        favorite: false
    },
    {
        id: 3,
        title: "Lose Yourself",
        artist: "Eminem",
        year: 2002,
        rating: 5,
        mood: "rap",
        cover: "images/lose-yourself.jpg",
        favorite: false
    },
    {
        id: 4,
        title: "Someone Like You",
        artist: "Adele",
        year: 2011,
        rating: 4,
        mood: "classic",
        cover: "images/someone-like-you.jpg",
        favorite: true
    }
];

// Load songs only on the first visit
const savedSongs = localStorage.getItem("nagham-songs");
const initializationDone = localStorage.getItem("nagham-initialized");

let songs;

if (initializationDone === null) {
    songs = savedSongs === null ? sampleSongs : JSON.parse(savedSongs);

    if (savedSongs === null) {
        localStorage.setItem("nagham-songs", JSON.stringify(songs));
    }

    localStorage.setItem("nagham-initialized", "true");
} else {
    songs = JSON.parse(savedSongs) || [];
}
// Update default song covers
const defaultCovers = {
    "Blinding Lights": "images/blinding-lights.jpg",
    "Perfect": "images/perfect.jpg",
    "Lose Yourself": "images/lose-yourself.jpg",
    "Someone Like You": "images/someone-like-you.jpg"
};

songs.forEach(function (song) {
    if (defaultCovers[song.title]) {
        song.cover = defaultCovers[song.title];
    }
});

localStorage.setItem("nagham-songs", JSON.stringify(songs));

let currentMood = "all";
let editingSongId = null;
let showFavoritesOnly = false;

// Save songs in localStorage
function saveSongs() {
    localStorage.setItem("nagham-songs", JSON.stringify(songs));
}

// Open dialog to add a song
addSongBtn.addEventListener("click", function () {
    editingSongId = null;
    songForm.reset();

    dialogTitle.textContent = "Add New Song";

    songDialog.showModal();
});

// Close dialog
function closeDialog() {
    songDialog.close();
    songForm.reset();
    editingSongId = null;
}

closeDialogBtn.addEventListener("click", closeDialog);
cancelBtn.addEventListener("click", closeDialog);

// Add or edit a song
songForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const song = {
        id: editingSongId || Date.now(),
        title: titleInput.value.trim(),
        artist: artistInput.value.trim(),
        year: Number(yearInput.value),
        rating: Number(ratingInput.value),
        mood: moodInput.value,
        cover: coverInput.value.trim(),
        favorite: favoriteInput.checked
    };

    if (editingSongId !== null) {
        songs = songs.map(function (oldSong) {
            return oldSong.id === editingSongId ? song : oldSong;
        });
    } else {
        songs.push(song);
    }

    saveSongs();
    renderSongs();
    closeDialog();
});

// Display songs
function renderSongs() {
    songsContainer.replaceChildren();

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredSongs = songs.filter(function (song) {
        const matchesSearch =
            song.title.toLowerCase().includes(searchText) ||
            song.artist.toLowerCase().includes(searchText);

        const matchesMood =
            showFavoritesOnly ||
            currentMood === "all" ||
            song.mood === currentMood;

        const matchesFavorite =
            !showFavoritesOnly || song.favorite;

        return matchesSearch && matchesMood && matchesFavorite;
    });

    filteredSongs.forEach(function (song) {
        const card = document.createElement("article");
        card.className = "song-card";

        const image = document.createElement("img");
        image.src = song.cover;
        image.alt = song.title + " album cover";

        image.addEventListener("error", function () {
            image.alt = "Album cover unavailable";
        });

        const title = document.createElement("h3");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = "Artist: " + song.artist;

        const year = document.createElement("p");
        year.textContent = "Year: " + song.year;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + "⭐".repeat(song.rating);

        const mood = document.createElement("p");
        mood.textContent = "Mood: " + song.mood;

        // Favorite button
        const favoriteBtn = document.createElement("button");
        favoriteBtn.type = "button";
        favoriteBtn.textContent = song.favorite
            ? "❤️ Favorite"
            : "♡ Add to Favorites";

        favoriteBtn.addEventListener("click", function () {
            song.favorite = !song.favorite;

            saveSongs();
            renderSongs();
        });

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function () {
            editSong(song);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            songs = songs.filter(function (item) {
                return item.id !== song.id;
            });

            saveSongs();
            renderSongs();
        });

        card.append(
            image,
            title,
            artist,
            year,
            rating,
            mood,
            favoriteBtn,
            editBtn,
            deleteBtn
        );

        songsContainer.appendChild(card);
    });

    if (filteredSongs.length === 0) {
        const message = document.createElement("p");
        message.textContent = showFavoritesOnly
            ? "No favorite songs found."
            : "No songs found.";

        songsContainer.appendChild(message);
    }
}

// Edit a song
function editSong(song) {
    editingSongId = song.id;

    titleInput.value = song.title;
    artistInput.value = song.artist;
    yearInput.value = song.year;
    ratingInput.value = song.rating;
    moodInput.value = song.mood;
    coverInput.value = song.cover;
    favoriteInput.checked = song.favorite;

    dialogTitle.textContent = "Edit Song";

    songDialog.showModal();
}

// Search songs
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    renderSongs();
});

searchInput.addEventListener("input", renderSongs);

// Filter songs by mood
const filterButtons = document.querySelectorAll("main ul button");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentMood = button.textContent.toLowerCase();
        renderSongs();
    });
});

// Show all songs
allSongsBtn.addEventListener("click", function () {
    showFavoritesOnly = false;
    currentMood = "all";

    allSongsBtn.classList.add("active");
    favoritesBtn.classList.remove("active");

    renderSongs();
});

// Show favorite songs only
favoritesBtn.addEventListener("click", function () {
    showFavoritesOnly = true;
    currentMood = "all";

    favoritesBtn.classList.add("active");
    allSongsBtn.classList.remove("active");

    renderSongs();
});

// Initial display
renderSongs();
