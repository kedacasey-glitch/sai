// ===== albums.js =====

let modalQueue = [];

document.addEventListener('DOMContentLoaded', () => {
  renderAlbumGrid('albumGrid', ALBUMS);
  renderAlbumGrid('suggestedGrid', [...ALBUMS].reverse());
  document.getElementById('albumSearch').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    const filtered = ALBUMS.filter(a => a.name.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q));
    renderAlbumGrid('albumGrid', filtered);
  });
  initSearch('albumSearch');
});

function renderAlbumGrid(gridId, list) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = list.map(al => `
    <div class="album-card" onclick='openAlbumModal(${al.id})'>
      <div class="album-play-overlay"><span>▶</span></div>
      <img src="${al.img}" class="album-img" alt="${al.name}" onerror="this.style.background='#333'">
      <p class="album-title">${al.name}</p>
      <p class="album-artist">${al.artist}</p>
    </div>
  `).join('');
}

function openAlbumModal(id) {
  const al = ALBUMS.find(a => a.id === id);
  if (!al) return;
  modalQueue = al.songIds;

  const header = document.getElementById('modalHeader');
  header.style.background = al.gradient;
  header.innerHTML = `
    <div class="modal-cover-wrap">
      <img src="${al.img}" class="modal-cover-img" onerror="this.style.display='none'">
      <div>
        <p class="modal-sub">Album</p>
        <h2>${al.name}</h2>
        <p>${al.artist}</p>
        <button class="modal-play-all" onclick="playSong(${al.songIds[0]},${JSON.stringify(al.songIds)})">▶ Play All</button>
      </div>
    </div>
  `;
  renderModalSongs(al.songIds);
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
