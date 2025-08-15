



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
    {songName: "Court-Side ", filePath: "Songs1/1.mp3",coverPath:"image1/image8.jpg"},
    {songName: "Wavy", filePath: "Songs1/2.mp3", coverPath:"image1/image3.jpg"},
    {songName: "295", filePath: "Songs1/3.mp3", coverPath:"image1/image2.jpg"},
    {songName: "Don't Worry", filePath:"Songs1/4.mp3",coverPath:"image1/image1.jpeg"},
    {songName: "East Side Flow", filePath: "Songs1/5.mp3",coverPath:"image1/image7.jpg"},
    {songName: "Tu h toh main ", filePath: "Songs1/6.mp3",coverPath:"image1/image11.jpg"},
    {songName: "Trucker", filePath: "Songs1/7.mp3",coverPath:"image1/image9.jpg"},
    {songName: "Supreme", filePath: "Songs1/8.mp3",coverPath:"image1/image13.jpg"},
    {songName: "Dabya Nhi krte", filePath: "Songs1/9.mp3",coverPath:"image1/image10.jpg"},
    {songName: "Gucci Gabru", filePath: "Songs1/10.mp3",coverPath:"image1/image12.jpg"},
    {songName: "Legend", filePath: "Songs1/11.mp3",coverPath:"image1/image6.jpg"},
    {songName: "Pbx1", filePath: "Songs1/12.mp3",coverPath:"image1/image5.webp"},
    {songName: "Jaat Intro", filePath: "Songs1/13.mp3",coverPath:"image1/m1.jpg"},
    {songName: "Non-Stop Haryanvi", filePath: "Songs1/14.mp3", coverPath:"image1/m2.jpg"},
    {songName: "Breeta", filePath: "Songs1/15.mp3", coverPath:"image1/m3.jpg"},
    {songName:"Ashiq", filePath:"Songs1/16.mp3",coverPath:"image1/m10.jpg"},
    {songName: "Tag Awara ke", filePath: "Songs1/17.mp3",coverPath:"image1/m4.jpg"},
    {songName: "Insecure", filePath: "Songs1/18.mp3",coverPath:"image1/m7.jpg"},
    // {songName: "M Tere Prem Mai", filePath: "19.mp3",coverPath:"image1/m8.jpg"},
    {songName: "Naam Tera", filePath: "Songs1/20.mp3",coverPath:"image1/m11.jpg"},
    {songName: "Apsara", filePath: "Songs1/21.mp3",coverPath:"image1/m9.jpg"},
    {songName: "Weapon ", filePath: "Songs1/22.mp3",coverPath:"image1/m5.jpg"},
    {songName: "Backbone", filePath: "Songs1/23.mp3",coverPath:"image1/m6.jpg"},
    {songName: "Fuck'em all", filePath: "Songs1/24.mp3",coverPath:"image1/m12.jpg"},


]

// Initialize song items (covers & names)
songItems.forEach((element, i) => {
    if (songs[i]?.coverPath) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    }
    element.getElementsByClassName("songName")[0].innerText = songs[i]?.songName || "Unknown Song";
    // element.getElementsByClassName("songItemPlay")[0].id = i;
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

// Play Song When user Clicked in List
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id); //user ne kis prr click kiya h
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