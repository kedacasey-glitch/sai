// ============================================================
//  player.js  –  Shared music data + floating player engine
//  Add <script src="player.js"></script> to EVERY page
// ============================================================

// ── SONG CATALOGUE ──────────────────────────────────────────
const SONGS = [
  { id:1,  title:"3 Nights",                artist:"Dominic Fike",      img:"domi.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",  duration:"3:10" },
  { id:2,  title:"Glue Song",               artist:"Beabadoobee",       img:"yearn.jpg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",  duration:"2:45" },
  { id:3,  title:"Best Part",               artist:"Daniel Caesar",     img:"dom.jpg",     src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",  duration:"3:29" },
  { id:4,  title:"Starboy",                 artist:"The Weeknd",        img:"bading.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",  duration:"3:50" },
  { id:5,  title:"Swim",                    artist:"Chase Atlantic",    img:"hollis.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",  duration:"4:02" },
  { id:6,  title:"Baby Doll",               artist:"Dominic Fike",      img:"domi.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",  duration:"3:22" },
  { id:7,  title:"Softcore",                artist:"The Neighbourhood", img:"hollis.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",  duration:"3:15" },
  { id:8,  title:"Die For You",             artist:"The Weeknd",        img:"bading.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",  duration:"4:20" },
  { id:9,  title:"Telepatía",               artist:"Kali Uchis",        img:"yearn.jpg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",  duration:"3:05" },
  { id:10, title:"Golden Hour",             artist:"JVKE",              img:"dom.jpg",     src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", duration:"3:08" },
  { id:11, title:"Nonsense",               artist:"Sabrina Carpenter", img:"prof.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", duration:"2:58" },
  { id:12, title:"Cruel Summer",           artist:"Taylor Swift",      img:"yearn.jpg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", duration:"2:58" },
  { id:13, title:"Moth to a Flame",        artist:"Swedish House Mafia",img:"hollis.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", duration:"3:44" },
  { id:14, title:"Something in the Orange",artist:"Zach Bryan",        img:"dom.jpg",     src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", duration:"4:11" },
  { id:15, title:"Blinding Lights",        artist:"The Weeknd",        img:"bading.jpeg", src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", duration:"3:22" },
  { id:16, title:"Lose You to Love Me",    artist:"Selena Gomez",      img:"prof.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", duration:"3:26" },
  { id:17, title:"Infinity",               artist:"Jaymes Young",      img:"domi.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",  duration:"4:00" },
  { id:18, title:"Softly",                 artist:"Karan Aujla",       img:"domi.jpeg",   src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",  duration:"3:33" },
];

// ── PLAYLISTS ────────────────────────────────────────────────
const PLAYLISTS = [
  { id:0, name:"Late Night Feels",  icon:"🌙", gradient:"linear-gradient(135deg,#6B1A1A,#c0392b)", songIds:[1,2,3,6,12,17] },
  { id:1, name:"Chill Waves",       icon:"🌊", gradient:"linear-gradient(135deg,#1a3a6b,#2980b9)", songIds:[2,9,10,11,14] },
  { id:2, name:"Indie Garden",      icon:"🌿", gradient:"linear-gradient(135deg,#1a6b2a,#27ae60)", songIds:[2,3,7,14,17] },
  { id:3, name:"R&B Soul",          icon:"✨", gradient:"linear-gradient(135deg,#5b1a6b,#8e44ad)", songIds:[3,4,8,9,11,16] },
  { id:4, name:"Hype Mode",         icon:"🔥", gradient:"linear-gradient(135deg,#6b4a1a,#e67e22)", songIds:[4,5,7,13,15] },
  { id:5, name:"Morning Coffee",    icon:"☕", gradient:"linear-gradient(135deg,#1a5f6b,#16a085)", songIds:[10,11,12,14,17] },
  { id:6, name:"Maroon Favorites",  icon:"❤️", gradient:"linear-gradient(135deg,#3d0c0c,#E53935)", songIds:[1,4,6,8,15,18] },
];

// ── ALBUMS ───────────────────────────────────────────────────
const ALBUMS = [
  { id:0, name:"Misses",         artist:"Dominic Fike",  img:"domi.jpeg",   gradient:"linear-gradient(135deg,#6B1A1A,#222)", songIds:[1,6,17,18] },
  { id:1, name:"Doggy",          artist:"Kevin Abstract",img:"dom.jpg",     gradient:"linear-gradient(135deg,#1a3a6b,#222)", songIds:[3,10,14] },
  { id:2, name:"SOS",            artist:"SZA",           img:"yearn.jpg",   gradient:"linear-gradient(135deg,#1a6b2a,#222)", songIds:[2,9,12,16] },
  { id:3, name:"Phases",         artist:"Chase Atlantic",img:"hollis.jpeg", gradient:"linear-gradient(135deg,#5b1a6b,#222)", songIds:[5,7,13] },
  { id:4, name:"After Hours",    artist:"The Weeknd",    img:"bading.jpeg", gradient:"linear-gradient(135deg,#6b1a1a,#111)", songIds:[4,8,15] },
  { id:5, name:"emails i can't send",artist:"Sabrina Carpenter",img:"prof.jpeg",gradient:"linear-gradient(135deg,#1a5f6b,#222)", songIds:[11,16] },
];

// ── CHARTS ───────────────────────────────────────────────────
const CHARTS = [
  { id:0, name:"Top 50 – Global",      icon:"🌍", gradient:"linear-gradient(135deg,#1e3264,#3354a9)", songIds:[15,4,12,8,1,11,3,9] },
  { id:1, name:"Top 50 – Philippines", icon:"🇵🇭", gradient:"linear-gradient(135deg,#8d67ab,#503750)", songIds:[2,6,17,10,5,18,7,14] },
  { id:2, name:"Viral Hits",           icon:"📈", gradient:"linear-gradient(135deg,#148a08,#0a4d04)", songIds:[11,12,9,16,2,1,13,3] },
  { id:3, name:"Maroon Essentials",    icon:"❤️", gradient:"linear-gradient(135deg,#7B1A1A,#3D0C0C)", songIds:[1,6,18,4,8,15,3,7] },
];

// ── PLAYER STATE ─────────────────────────────────────────────
let currentQueue   = [];
let currentIndex   = 0;
let isPlaying      = false;
let isMuted        = false;
let audio          = null;

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildFloatingPlayer();
  restorePlayerState();
  updateAuthUI();
});

// ── BUILD FLOATING PLAYER ────────────────────────────────────
function buildFloatingPlayer() {
  // Inject audio element
  audio = new Audio();
  audio.addEventListener('timeupdate', onTimeUpdate);
  audio.addEventListener('ended',      onSongEnded);
  audio.addEventListener('loadedmetadata', onMetaLoaded);

  // Inject floating player HTML
  const html = `
  <div id="floatingPlayer" class="fp-bar">
    <!-- DRAG HANDLE -->
    <div class="fp-drag" id="fpDrag" title="Drag to move">⠿</div>

    <!-- SONG INFO -->
    <div class="fp-info">
      <img id="fpThumb" src="logo.jpg" class="fp-thumb" alt="cover">
      <div class="fp-text">
        <span id="fpTitle">Select a song</span>
        <span id="fpArtist">—</span>
      </div>
      <button class="fp-heart" id="fpHeart" onclick="toggleHeart()" title="Like">♡</button>
    </div>

    <!-- CONTROLS -->
    <div class="fp-center">
      <div class="fp-controls">
        <button class="fp-btn" onclick="prevSong()" title="Previous">⏮</button>
        <button class="fp-btn fp-play" id="fpPlayBtn" onclick="togglePlay()">▶</button>
        <button class="fp-btn" onclick="nextSong()" title="Next">⏭</button>
      </div>
      <div class="fp-progress-row">
        <span id="fpCurrent">0:00</span>
        <input type="range" id="fpSeek" class="fp-seek" min="0" value="0" step="0.1">
        <span id="fpDuration">0:00</span>
      </div>
    </div>

    <!-- VOLUME -->
    <div class="fp-right">
      <button class="fp-btn fp-vol-btn" onclick="toggleMute()" id="fpVolIcon">🔊</button>
      <input type="range" id="fpVolume" class="fp-vol" min="0" max="1" step="0.01" value="0.8">
      <button class="fp-btn fp-collapse" onclick="collapsePlayer()" title="Minimize">▼</button>
    </div>
  </div>

  <!-- MINI TAB (shown when collapsed) -->
  <div id="fpMini" class="fp-mini" onclick="expandPlayer()" style="display:none;">
    <img id="fpMiniThumb" src="logo.jpg" class="fp-mini-thumb" alt="">
    <span id="fpMiniTitle">MaroonBeat</span>
    <button class="fp-mini-play" onclick="event.stopPropagation();togglePlay();" id="fpMiniPlay">▶</button>
  </div>
  `;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  document.body.appendChild(wrapper);

  // Seek bar
  document.getElementById('fpSeek').addEventListener('input', e => {
    if (audio.duration) audio.currentTime = e.target.value;
  });

  // Volume
  audio.volume = 0.8;
  document.getElementById('fpVolume').addEventListener('input', e => {
    audio.volume = e.target.value;
    document.getElementById('fpVolIcon').textContent = e.target.value == 0 ? '🔇' : '🔊';
  });

  // Drag
  makeDraggable(document.getElementById('floatingPlayer'), document.getElementById('fpDrag'));
}

// ── PLAY A SONG ──────────────────────────────────────────────
function playSong(songId, queue) {
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;

  currentQueue = queue || SONGS.map(s => s.id);
  currentIndex = currentQueue.indexOf(songId);

  audio.src = song.src;
  audio.play().catch(() => {});
  isPlaying = true;

  updatePlayerUI(song);
  savePlayerState(songId);
}

function updatePlayerUI(song) {
  if (!song) return;

  // Floating bar
  document.getElementById('fpThumb').src     = song.img;
  document.getElementById('fpTitle').textContent  = song.title;
  document.getElementById('fpArtist').textContent = song.artist;
  document.getElementById('fpPlayBtn').textContent = isPlaying ? '⏸' : '▶';
  document.getElementById('fpMiniThumb').src  = song.img;
  document.getElementById('fpMiniTitle').textContent = song.title;
  document.getElementById('fpMiniPlay').textContent  = isPlaying ? '⏸' : '▶';
}

function togglePlay() {
  if (!audio.src) return;
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play().catch(() => {});
    isPlaying = true;
  }
  document.getElementById('fpPlayBtn').textContent  = isPlaying ? '⏸' : '▶';
  document.getElementById('fpMiniPlay').textContent = isPlaying ? '⏸' : '▶';
}

function nextSong() {
  if (!currentQueue.length) return;
  currentIndex = (currentIndex + 1) % currentQueue.length;
  playSong(currentQueue[currentIndex], currentQueue);
}

function prevSong() {
  if (!currentQueue.length) return;
  currentIndex = (currentIndex - 1 + currentQueue.length) % currentQueue.length;
  playSong(currentQueue[currentIndex], currentQueue);
}

function onSongEnded() { nextSong(); }

function onTimeUpdate() {
  const seek = document.getElementById('fpSeek');
  if (audio.duration) {
    seek.max   = audio.duration;
    seek.value = audio.currentTime;
    document.getElementById('fpCurrent').textContent = formatTime(audio.currentTime);
  }
}

function onMetaLoaded() {
  document.getElementById('fpDuration').textContent = formatTime(audio.duration);
}

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2,'0');
  return `${m}:${sec}`;
}

function toggleMute() {
  isMuted = !isMuted;
  audio.muted = isMuted;
  document.getElementById('fpVolIcon').textContent = isMuted ? '🔇' : '🔊';
}

function toggleHeart() {
  const btn = document.getElementById('fpHeart');
  btn.classList.toggle('liked');
  btn.textContent = btn.classList.contains('liked') ? '♥' : '♡';
}

// ── COLLAPSE / EXPAND ────────────────────────────────────────
function collapsePlayer() {
  document.getElementById('floatingPlayer').style.display = 'none';
  document.getElementById('fpMini').style.display = 'flex';
}

function expandPlayer() {
  document.getElementById('floatingPlayer').style.display = 'flex';
  document.getElementById('fpMini').style.display = 'none';
}

// ── DRAG ────────────────────────────────────────────────────
function makeDraggable(el, handle) {
  let ox = 0, oy = 0, startX = 0, startY = 0;
  handle.addEventListener('mousedown', e => {
    e.preventDefault();
    startX = e.clientX; startY = e.clientY;
    const rect = el.getBoundingClientRect();
    el.style.bottom = 'auto';
    el.style.left   = rect.left + 'px';
    el.style.top    = rect.top  + 'px';
    el.style.right  = 'auto';
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup',  stopDrag);
  });

  function drag(e) {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = e.clientX; startY = e.clientY;
    el.style.left = (el.getBoundingClientRect().left + dx) + 'px';
    el.style.top  = (el.getBoundingClientRect().top  + dy) + 'px';
  }

  function stopDrag() {
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup',  stopDrag);
  }
}

// ── PERSIST ACROSS PAGES ────────────────────────────────────
function savePlayerState(songId) {
  localStorage.setItem('mb_songId', songId);
  localStorage.setItem('mb_queue',  JSON.stringify(currentQueue));
}

function restorePlayerState() {
  const songId = parseInt(localStorage.getItem('mb_songId'));
  const queue  = JSON.parse(localStorage.getItem('mb_queue') || '[]');
  if (!songId) return;
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;
  currentQueue = queue.length ? queue : SONGS.map(s => s.id);
  currentIndex = currentQueue.indexOf(songId);
  audio.src = song.src;
  isPlaying  = false;
  updatePlayerUI(song);
}

// ── AUTH UI (shared) ─────────────────────────────────────────
function updateAuthUI() {
  const isLoggedIn = localStorage.getItem('mbLoggedIn') === 'true';
  const user = JSON.parse(localStorage.getItem('mbUser') || '{}');
  const loginBtn   = document.getElementById('loginBtn');
  const userAvatar = document.getElementById('userAvatar');
  const logoutBtn  = document.getElementById('logoutBtn');
  const userName   = document.getElementById('userName');
  if (!loginBtn) return;
  if (isLoggedIn && user.name) {
    loginBtn.style.display   = 'none';
    userAvatar.style.display = 'flex';
    logoutBtn.style.display  = 'inline-block';
    if (userName) userName.textContent = user.name;
  } else {
    loginBtn.style.display   = 'inline-block';
    userAvatar.style.display = 'none';
    logoutBtn.style.display  = 'none';
  }
}

function logout() {
  localStorage.removeItem('mbLoggedIn');
  window.location.href = 'login.html';
}

// ── SEARCH (used on index + playlist) ───────────────────────
function initSearch(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    const results = SONGS.filter(s =>
      s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );
    showSearchResults(results, q);
  });
  input.addEventListener('blur', () => {
    setTimeout(() => {
      const d = document.getElementById('searchDropdown');
      if (d) d.remove();
    }, 200);
  });
}

function showSearchResults(results, q) {
  let d = document.getElementById('searchDropdown');
  if (!q) { if (d) d.remove(); return; }
  if (!d) {
    d = document.createElement('div');
    d.id = 'searchDropdown';
    d.className = 'search-dropdown';
    document.querySelector('.search-container').appendChild(d);
  }
  if (!results.length) {
    d.innerHTML = '<div class="sd-empty">No results found</div>';
    return;
  }
  d.innerHTML = results.slice(0,6).map(s => `
    <div class="sd-item" onclick="playSong(${s.id}, null)">
      <img src="${s.img}" class="sd-thumb" onerror="this.src='logo.jpg'">
      <div class="sd-info">
        <span class="sd-title">${s.title}</span>
        <span class="sd-artist">${s.artist}</span>
      </div>
      <span class="sd-play">▶</span>
    </div>
  `).join('');
}
