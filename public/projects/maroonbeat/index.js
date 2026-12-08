// ===== index.js =====

const ARTISTS = [
  { name:"Dominic Fike",  img:"domi.jpeg",  songIds:[1,6,17,18] },
  { name:"Beabadoobee",   img:"yearn.jpg",  songIds:[2,12] },
  { name:"Daniel Caesar", img:"dom.jpg",    songIds:[3,10] },
  { name:"Bad Bunny",     img:"bading.jpeg",songIds:[4,8,15] },
  { name:"SZA",           img:"yearn.jpg",  songIds:[9,12,16] },
  { name:"Chase Atlantic",img:"hollis.jpeg",songIds:[5,7,13] },
  { name:"The Weeknd",    img:"bading.jpeg",songIds:[4,8,15] },
  { name:"Laufey",        img:"prof.jpeg",  songIds:[11,16] },
];

document.addEventListener('DOMContentLoaded', () => {
  renderArtists();
  renderAlbums();
  renderCharts();
  initSearch('mainSearch');
});

function renderArtists() {
  const grid = document.getElementById('artistGrid');
  grid.innerHTML = ARTISTS.map(a => `
    <div class="artist-card" onclick='openCollectionModal("${a.name}","Artist","${a.img}",${JSON.stringify(a.songIds)},"linear-gradient(135deg,#1a1a1a,#3d0c0c)")'>
      <img src="${a.img}" class="artist-img" alt="${a.name}" onerror="this.style.background='#333'">
      <p>${a.name}</p>
    </div>
  `).join('');
}

function renderAlbums() {
  const grid = document.getElementById('albumGrid');
  grid.innerHTML = ALBUMS.map(al => `
    <div class="album-card" onclick='openCollectionModal("${al.name}","${al.artist}","${al.img}",${JSON.stringify(al.songIds)},"${al.gradient}")'>
      <div class="album-play-overlay"><span>▶</span></div>
      <img src="${al.img}" class="album-img" alt="${al.name}" onerror="this.style.background='#333'">
      <p class="album-title">${al.name}</p>
      <p class="album-artist">${al.artist}</p>
    </div>
  `).join('');
}

function renderCharts() {
  const grid = document.getElementById('chartGrid');
  grid.innerHTML = CHARTS.map(c => `
    <div class="chart-card" onclick='openCollectionModal("${c.name}","Chart","",${JSON.stringify(c.songIds)},"${c.gradient}")'>
      <div class="chart-box" style="background:${c.gradient}">
        <span style="font-size:36px">${c.icon}</span>
        <p>${c.name}</p>
      </div>
      <p class="chart-label">${c.name}</p>
    </div>
  `).join('');
}

// ── MODAL ────────────────────────────────────────────────────
let modalQueue = [];

function openCollectionModal(name, sub, img, songIds, gradient) {
  modalQueue = songIds;
  const header = document.getElementById('modalHeader');
  header.style.background = gradient;
  header.innerHTML = `
    <div class="modal-cover-wrap">
      ${img ? `<img src="${img}" class="modal-cover-img" onerror="this.style.display='none'">` : `<div class="modal-cover-icon">${name[0]}</div>`}
      <div>
        <h2>${name}</h2>
        <p>${sub}</p>
        <button class="modal-play-all" onclick="playAll()">▶ Play All</button>
      </div>
    </div>
  `;
  renderModalSongs(songIds);
  document.getElementById('modalSearch').value = '';
  document.getElementById('modal').style.display = 'flex';
}

function renderModalSongs(ids) {
  const list = document.getElementById('modalSongList');
  list.innerHTML = ids.map((id, i) => {
    const s = SONGS.find(x => x.id === id);
    if (!s) return '';
    return `
      <div class="modal-song-row" onclick='playSong(${s.id},${JSON.stringify(ids)})'>
        <span class="ms-num">${i+1}</span>
        <img src="${s.img}" class="ms-thumb" onerror="this.style.background='#333'">
        <div class="ms-info">
          <span class="ms-title">${s.title}</span>
          <span class="ms-artist">${s.artist}</span>
        </div>
        <span class="ms-dur">${s.duration}</span>
        <span class="ms-play">▶</span>
      </div>
    `;
  }).join('');
}

function playAll() {
  if (modalQueue.length) playSong(modalQueue[0], modalQueue);
}

function filterModal() {
  const q = document.getElementById('modalSearch').value.toLowerCase();
  const filtered = modalQueue.filter(id => {
    const s = SONGS.find(x => x.id === id);
    return s && (s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q));
  });
  renderModalSongs(filtered);
}

function closeModal(e) {
  if (e.target.id === 'modal') document.getElementById('modal').style.display = 'none';
}
