const songs = [
  {
    title: "Snooze",
    artist: "SZA",
    genre: "R&B",
    availability: "Available"
  },
  {
    title: "Always",
    artist: "Daniel Caesar",
    genre: "R&B",
    availability: "Available"
  },
  {
    title: "Thinking Bout You",
    artist: "Frank Ocean",
    genre: "R&B",
    availability: "Available"
  }
];

const songList = document.getElementById("song-list");

function displaySongs() {
  songList.innerHTML = "";

  for (const song of songs) {
    songList.innerHTML += `
      <li>
        <h3>${song.title}</h3>
        <p>By ${song.artist}</p>
        <p1>${song.genre}</p1>
        <p2>${song.availability}</p2>
      </li>
    `;
  }
}

function addSong() {
  const title = document.getElementById("song-title").value;
  const artist = document.getElementById("song-artist").value;
  const genre = document.getElementById("song-genre").value;
  const availability = document.getElementById("song-availability").value;

  const song = {
    title: title,
    artist: artist,
    genre: genre,
    availability: availability
  };

  songs.push(song);

  displaySongs();
}

displaySongs();