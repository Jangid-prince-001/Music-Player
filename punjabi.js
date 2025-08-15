
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});



console.log("Welcome to Spotify");

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio();
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let gif1 = document.getElementById('gif1');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

// Songs List (a1.mp3, a2.mp3, etc.)
let songs = [
    { songName: "Bachke bachke", filePath: "Songs3/a1.mp3", coverPath: "image3/image43.webp" },
    { songName: "Assault", filePath: "Songs3/a2.mp3", coverPath: "image3/image44.jpg" },
    { songName: "California Love", filePath: "Songs3/a3.mp3", coverPath: "image3/image45.jpg" },
    { songName: "Wadde Jigre", filePath: "Songs3/a4.mp3", coverPath: "image3/image46.jpg" },
    { songName: "They Know", filePath: "Songs3/a5.mp3", coverPath: "image3/image47.jpg" },
    { songName: "Big Things", filePath: "Songs3/a6.mp3", coverPath: "image3/image48.jpg" },
    { songName: "Jaan", filePath: "Songs3/a7.mp3", coverPath: "image3/image49.jpg" },
    { songName: "Courtside Qawali", filePath: "Songs3/a8.mp3", coverPath: "image3/image50.jpg" },
    { songName: "We Know Well", filePath: "Songs3/a9.mp3", coverPath: "image3/image51.jpg" },
    { songName: "Game Over", filePath: "a10.mp3", coverPath: "image3/image52.jpg" },
    { songName: "Aroma", filePath: "Songs3/a11.mp3", coverPath: "image3/image53.jpg" },
    { songName: "Kya Baat aa", filePath: "Songs3/a12.mp3", coverPath: "image3/image54.jpg" },
    { songName: "Arsh So jhde", filePath: "Songs3/a13.mp3", coverPath: "image3/image55.jpg" },
    { songName: "Charged up", filePath: "Songs3/a14.mp3", coverPath: "image3/image56.jpg" },
    { songName: "Police", filePath: "Songs3/a15.mp3", coverPath: "image3/image57.jpg" },
    { songName: "Winning Speech", filePath: "Songs3/a16.mp3", coverPath: "image3/image58.jpg" },
    { songName: "Champion's Anthem", filePath: "Songs3/a17.mp3", coverPath: "image3/image59.jpg" },
    { songName: "I'm Better Now", filePath: "Songs3/a18.mp3", coverPath: "image3/image65.jpeg" },
    { songName: "Chosen", filePath: "Songs3/a19.mp3", coverPath: "image3/image60.jpg" },
    { songName: "Built Different", filePath: "Songs3/a20.mp3", coverPath: "image3/image61.jpg" },
    { songName: "Sohne Lagde", filePath: "Songs3/a21.mp3", coverPath: "image3/image62.jpg" },
    { songName: "GOin off", filePath: "Songs3/a24.mp3", coverPath: "image3/image64.jpg" }
];

// Initialize song items (covers & names)
songItems.forEach((element, i) => {
    if (songs[i]?.coverPath) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    }
    element.getElementsByClassName("songName")[0].innerText = songs[i]?.songName || "Unknown Song";
    element.getElementsByClassName("songItemPlay")[0].id = i;
});

// Play/Pause Master Button
masterPlay.addEventListener("click", togglePlayPause);

// Toggle Play/Pause Function
function togglePlayPause() {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.replace('fa-play-circle', 'fa-pause-circle');
        if (gif) gif.style.opacity = 1;
        if (gif1) gif1.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.replace('fa-pause-circle', 'fa-play-circle');
        if (gif) gif.style.opacity = 0;
        if (gif1) gif1.style.opacity = 0;
    }
}

// Update Progress Bar
audioElement.addEventListener('timeupdate', () => {
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    myProgressBar.value = progress;
});

// Seek on Progress Bar Click
myProgressBar.addEventListener('input', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// Reset All Play Buttons
function makeAllPlays() {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.replace('fa-pause-circle', 'fa-play-circle');
    });
}

// Play Song When Clicked in List
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.replace('fa-play-circle', 'fa-pause-circle');
        playSelectedSong();
    });
});

// Play Selected Song
function playSelectedSong() {
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.replace('fa-play-circle', 'fa-pause-circle');
    if (gif) gif.style.opacity = 1;
    if (gif1) gif1.style.opacity = 1;
}

// Next Song Button
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    playSelectedSong();
    updatePlayButton();
});

// Previous Song Button
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    playSelectedSong();
    updatePlayButton();
});

// Update Play Button in List
function updatePlayButton() {
    makeAllPlays();
    const currentPlayButton = document.querySelector(`.songItemPlay[id="${songIndex}"]`);
    if (currentPlayButton) {
        currentPlayButton.classList.replace('fa-play-circle', 'fa-pause-circle');
    }
}

// Auto-play next song when current ends
audioElement.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    playSelectedSong();
    updatePlayButton();
});