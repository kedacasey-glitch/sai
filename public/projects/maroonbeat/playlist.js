// ===== playlist.js =====

let currentPlaylistIds = [];
let currentPlaylistName = '';

document.addEventListener('DOMContentLoaded', () => {
  renderPlaylistGrid();
  initSearch('plSearch');
  document.getElementById('plSearch').addEventListener('input', e => {
    filterGrid(e.target.value);
  });
});

function renderPlaylistGrid(list) {
  const grid = document.getElementById('playlistGrid');
  const data = list || PLAYLISTS;
  grid.innerHTML = data.map(pl => `
    <div class="pl-box" onclick='openPlaylist(${pl.id})'>
      <div class="pl-cover" style="background:${pl.gradient}">
        <span class="pl-icon">${pl.icon}</span>
        <div class="pl-hover-play">▶</div>
      </div>
      <div class="pl-meta">
        <h3>${pl.name}</h3>
        <p>${pl.songIds.length} songs</p>
      </div>
    </div>
  `).join('');
}

function filterGrid(q) {
  const lower = q.toLowerCase();
  const filtered = PLAYLISTS.filter(pl => pl.name.toLowerCase().includes(lower));
  renderPlaylistGrid(filtered);
}

function openPlaylist(id) {
  const pl = PLAYLISTS.find(p => p.id === id);
  if (!pl) return;

  currentPlaylistIds  = pl.songIds;
  currentPlaylistName = pl.name;

  document.getElementById('gridView').style.display   = 'none';
  document.getElementById('detailView').style.display = 'block';

  // Cover
  const cover = document.getElementById('detailCover');
  cover.style.background = pl.gradient;
  cover.innerHTML = `<span style="font-size:52px">${pl.icon}</span>`;

  document.getElementById('detailName').textContent  = pl.name;
  document.getElementById('detailCount').textContent = `${pl.songIds.length} songs`;
  document.getElementById('detailSearch').value = '';

  renderDetailSongs(pl.songIds);
}

function renderDetailSongs(ids) {
  const list = document.getElementById('detailSongList');
  list.innerHTML = ids.map((id, i) => {
    const s = SONGS.find(x => x.id === id);
    if (!s) return '';
    return `
      <div class="song-row" onclick='playSong(${s.id},${JSON.stringify(ids)})'>
        <span class="song-num">${i+1}</span>
        <div class="song-thumb"><img src="${s.img}" onerror="this.style.background='#333'"></div>
        <div class="song-info">
          <p class="song-name">${s.title}</p>
          <p class="song-artist">${s.artist}</p>
        </div>
        <span class="song-duration">${s.duration}</span>
        <span class="song-play-icon">▶</span>
      </div>
    `;
  }).join('');
}

function filterDetail() {
  const q = document.getElementById('detailSearch').value.toLowerCase();
  const filtered = currentPlaylistIds.filter(id => {
    const s = SONGS.find(x => x.id === id);
    return s && (s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q));
  });
  renderDetailSongs(filtered);
}

function playAllDetail() {
  if (currentPlaylistIds.length) playSong(currentPlaylistIds[0], currentPlaylistIds);
}

function showGrid() {
  document.getElementById('detailView').style.display = 'none';
  document.getElementById('gridView').style.display   = 'block';
}
