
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
    {songName: "Bekhyali", filePath: "Songs2/a.mp3", coverPath: "image2/image19.jpg"},
    {songName: "Pal Pal Dil K pass", filePath: "Songs2/b.mp3", coverPath: "image2/image20.jpeg"},
    {songName: "Tu h toh m hu", filePath: "Songs2/c.mp3", coverPath: "image2/image21.jpg"},
    {songName: "Khariyat", filePath: "Songs2/d.mp3", coverPath: "image2/image22.jpg"},
    {songName: "Aeh Dil h Mushkil", filePath: "Songs2/e.mp3", coverPath: "image2/image23.jpg"},
    {songName: "Enna sona", filePath: "Songs2/f.mp3", coverPath: "image2/image24.jpg"},
    {songName: "Naina", filePath: "Songs2/g.mp3", coverPath: "image2/image25.jpeg"},
    {songName: "M Phir Chauga", filePath: "Songs2/h.mp3", coverPath: "image2/image26.jpeg"},
    {songName: "Teri Meri Khani", filePath: "Songs2/i.mp3", coverPath: "image2/image27.jpg"},
    {songName: "Chaan Mereya", filePath: "Songs2/j.mp3", coverPath: "image2/image28.jpeg"},
    {songName: "Mushkurane Ki wajah", filePath: "Songs2/k.mp3", coverPath: "image2/image29.jpg"},
    {songName: "Samjahawan", filePath: "Songs2/l.mp3", coverPath: "image2/image30.jpg"},
    {songName: "Ik Varri aa", filePath: "Songs2/m.mp3", coverPath: "image2/image31.jpeg"},
    {songName: "Hawayein", filePath: "Songs2/n.mp3", coverPath: "image2/image33.jpeg"},
    {songName: "Thodi Jagah ", filePath: "Songs2/o.mp3", coverPath: "image2/image32.jpeg"},
    {songName: "Humari Adhuri", filePath: "Songs2/p.mp3", coverPath: "image2/image34.jpg"},
    {songName: "Sallar Bgmi", filePath: "Songs2/r.mp3", coverPath: "image2/image40.jpeg"},
    {songName: "Mann Bhrya", filePath: "Songs2/s.mp3", coverPath: "image2/image42.jpeg"},
    {songName: "Chicken Kuk do kuu", filePath: "Songs2/t.mp3", coverPath: "image2/image37.jpg"},
    {songName: "Tu jo Mila", filePath: "Songs2/u.mp3", coverPath: "image2/image36.jpeg"},
    {songName: "Aakhir Tumhe Aana ", filePath: "Songs2/v.mp3", coverPath: "image2/image41.jpg"},
    {songName: "Falak Tu Garaj tu", filePath: "Songs2/w.mp3", coverPath: "image2/image38.jpg"},
    {songName: "Kuch Toh Bta Zindgi", filePath: "Songs2/x.mp3", coverPath: "image2/image35.jpg"},
    {songName: "Sbb k Sapno Ki", filePath: "Songs2/y.mp3", coverPath: "image2/image39.jpg"}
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