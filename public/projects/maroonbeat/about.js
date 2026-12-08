// ===== about.js =====

document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
});

function updateAuthUI() {
  const isLoggedIn = localStorage.getItem('mbLoggedIn') === 'true';
  const user = JSON.parse(localStorage.getItem('mbUser') || '{}');

  const loginBtn   = document.getElementById('loginBtn');
  const userAvatar = document.getElementById('userAvatar');
  const logoutBtn  = document.getElementById('logoutBtn');
  const userName   = document.getElementById('userName');

  if (isLoggedIn && user.name) {
    loginBtn.style.display   = 'none';
    userAvatar.style.display = 'flex';
    logoutBtn.style.display  = 'inline-block';
    userName.textContent = user.name;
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
