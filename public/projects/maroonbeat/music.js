// ===== music.js — Shared music engine for all pages =====

// ── SONG DATABASE ──
const SONGS = [
  { id:1,  title:"3 Nights",          artist:"Dominic Fike",   img:"domi.jpeg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id:2,  title:"Baby Doll",         artist:"Dominic Fike",   img:"domi.jpeg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id:3,  title:"Best Part",         artist:"Daniel Caesar",  img:"dom.jpg",    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id:4,  title:"Get You",           artist:"Daniel Caesar",  img:"dom.jpg",    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { id:5,  title:"Glue Song",         artist:"Beabadoobee",    img:"yearn.jpg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { id:6,  title:"Coffee",            artist:"Beabadoobee",    img:"yearn.jpg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
  { id:7,  title:"Starboy",           artist:"Bad Bunny",      img:"bading.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { id:8,  title:"Tití Me Preguntó",  artist:"Bad Bunny",      img:"bading.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { id:9,  title:"Swim",              artist:"Chase Atlantic", img:"hollis.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { id:10, title:"Triggered",         artist:"Chase Atlantic", img:"hollis.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"},
  { id:11, title:"Kill Bill",         artist:"SZA",            img:"yearn.jpg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"},
  { id:12, title:"Good Days",         artist:"SZA",            img:"yearn.jpg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"},
  { id:13, title:"Lose You To Love Me",artist:"Dominic Fike",  img:"domi.jpeg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"},
  { id:14, title:"Telepatía",         artist:"Bad Bunny",      img:"bading.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"},
  { id:15, title:"Phases",            artist:"Chase Atlantic", img:"hollis.jpeg",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"},
  { id:16, title:"Misses",            artist:"Dominic Fike",   img:"domi.jpeg",  src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3"},
];

// ── PLAYLISTS ──
const PLAYLISTS = [
  { id:0, name:"Late Night Feels",  icon:"🌙", gradient:"linear-gradient(135deg,#6B1A1A,#c0392b)", songs:[1,3,9,11,13,15] },
  { id:1, name:"Chill Waves",       icon:"🌊", gradient:"linear-gradient(135deg,#1a3a6b,#2980b9)", songs:[5,6,3,4,12] },
  { id:2, name:"Indie Garden",      icon:"🌿", gradient:"linear-gradient(135deg,#1a6b2a,#27ae60)", songs:[1,5,3,11,16] },
  { id:3, name:"R&B Soul",          icon:"✨", gradient:"linear-gradient(135deg,#5b1a6b,#8e44ad)", songs:[3,4,11,12,6,13] },
  { id:4, name:"Hype Mode",         icon:"🔥", gradient:"linear-gradient(135deg,#6b4a1a,#e67e22)", songs:[7,8,9,14,10] },
  { id:5, name:"Morning Coffee",    icon:"☕", gradient:"linear-gradient(135deg,#1a5f6b,#16a085)", songs:[5,3,6,12,16] },
  { id:6, name:"Maroon Favorites",  icon:"❤️", gradient:"linear-gradient(135deg,#3d0c0c,#E53935)", songs:[1,2,9,10,13,15] },
];

// ── ALBUMS ──
const ALBUMS = [
  { id:0, name:"Doggy",   artist:"Kevin Abstract", img:"dom.jpg",    songs:[3,4,11,12] },
  { id:1, name:"Misses",  artist:"Dominic Fike",   img:"domi.jpeg",  songs:[1,2,13,16] },
  { id:2, name:"SOS",     artist:"SZA",            img:"yearn.jpg",  songs:[11,12,5,6] },
  { id:3, name:"Phases",  artist:"Chase Atlantic", img:"hollis.jpeg",songs:[9,10,15,7] },
];

// ── PLAYER STATE ──
let currentQueue  = [];   // array of song IDs currently playing
let currentIndex  = 0;
let isPlaying     = false;
let audio         = null;

function getSong(id) { return SONGS.find(s => s.id === id); }

// ── INIT PLAYER (call once per page) ──
function initPlayer() {
  audio = document.getElementById('audioPlayer');
  if (!audio) return;

  audio.addEventListener('timeupdate', onTimeUpdate);
  audio.addEventListener('ended',      onSongEnded);
  audio.addEventListener('loadedmetadata', onMetaLoaded);

  const bar = document.getElementById('progressBar');
  if (bar) bar.addEventListener('input', onSeek);

  // restore last played song if any
  const saved = JSON.parse(localStorage.getItem('mbNowPlaying') || 'null');
  if (saved) {
    const song = getSong(saved.id);
    if (song) updatePlayerUI(song);
  }
}

// ── PLAY A SONG ──
function playSong(songId, queue) {
  if (queue) currentQueue = queue;
  currentIndex = currentQueue.indexOf(songId);
  if (currentIndex < 0) { currentQueue = [songId]; currentIndex = 0; }

  const song = getSong(songId);
  if (!song) return;

  audio.src = song.src;
  audio.play().catch(() => {});
  isPlaying = true;

  updatePlayerUI(song);
  highlightActiveSong(songId);
  localStorage.setItem('mbNowPlaying', JSON.stringify({ id: songId }));
}

function updatePlayerUI(song) {
  const thumb  = document.getElementById('sidebarThumb');
  const title  = document.getElementById('sidebarTitle');
  const artist = document.getElementById('sidebarArtist');
  const btn    = document.getElementById('sidebarPlayBtn');

  if (thumb)  thumb.src = song.img;
  if (title)  title.textContent = song.title;
  if (artist) artist.textContent = song.artist;
  if (btn)    btn.textContent = isPlaying ? '⏸' : '▶';
}

function togglePlay() {
  if (!audio || !audio.src) return;
  if (isPlaying) { audio.pause(); isPlaying = false; }
  else           { audio.play().catch(() => {}); isPlaying = true; }
  const btn = document.getElementById('sidebarPlayBtn');
  if (btn) btn.textContent = isPlaying ? '⏸' : '▶';
}

function nextSong() {
  if (!currentQueue.length) return;
  currentIndex = (currentIndex + 1) % currentQueue.length;
  playSong(currentQueue[currentIndex]);
}

function prevSong() {
  if (!currentQueue.length) return;
  currentIndex = (currentIndex - 1 + currentQueue.length) % currentQueue.length;
  playSong(currentQueue[currentIndex]);
}

function onSongEnded() { nextSong(); }

function onTimeUpdate() {
  if (!audio.duration) return;
  const bar = document.getElementById('progressBar');
  const cur = document.getElementById('currentTime');
  if (bar) bar.value = (audio.currentTime / audio.duration) * 100;
  if (cur) cur.textContent = fmtTime(audio.currentTime);
}

function onMetaLoaded() {
  const tot = document.getElementById('totalTime');
  const bar = document.getElementById('progressBar');
  if (tot) tot.textContent = fmtTime(audio.duration);
  if (bar) { bar.max = 100; bar.value = 0; }
}

function onSeek(e) {
  if (!audio.duration) return;
  audio.currentTime = (e.target.value / 100) * audio.duration;
}

function fmtTime(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

function highlightActiveSong(songId) {
  document.querySelectorAll('.song-row').forEach(r => {
    r.classList.toggle('playing', parseInt(r.dataset.songId) === songId);
  });
}

// ── AUTH HELPERS (shared) ──
function updateAuthUI() {
  const isLoggedIn = localStorage.getItem('mbLoggedIn') === 'true';
  const user = JSON.parse(localStorage.getItem('mbUser') || '{}');

  const loginBtn   = document.getElementById('loginBtn');
  const userAvatar = document.getElementById('userAvatar');
  const logoutBtn  = document.getElementById('logoutBtn');
  const userName   = document.getElementById('userName');

  if (isLoggedIn && user.name) {
    if (loginBtn)   loginBtn.style.display   = 'none';
    if (userAvatar) userAvatar.style.display = 'flex';
    if (logoutBtn)  logoutBtn.style.display  = 'inline-block';
    if (userName)   userName.textContent     = user.name;
  } else {
    if (loginBtn)   loginBtn.style.display   = 'inline-block';
    if (userAvatar) userAvatar.style.display = 'none';
    if (logoutBtn)  logoutBtn.style.display  = 'none';
  }
}

function logout() {
  localStorage.removeItem('mbLoggedIn');
  window.location.href = 'login.html';
}

// ── SEARCH ──
function initSearch(filterFn) {
  const input = document.querySelector('.search-input');
  if (!input) return;
  input.addEventListener('input', e => filterFn(e.target.value.toLowerCase().trim()));
}
