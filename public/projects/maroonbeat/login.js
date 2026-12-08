// ===== login.js =====

function switchTab(tab) {
  const loginSection  = document.getElementById('loginSection');
  const signupSection = document.getElementById('signupSection');
  const loginTab      = document.getElementById('loginTab');
  const signupTab     = document.getElementById('signupTab');

  if (tab === 'login') {
    loginSection.classList.add('active');
    signupSection.classList.remove('active');
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
  } else {
    signupSection.classList.add('active');
    loginSection.classList.remove('active');
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
  }

  hideBanner();
}

function showBanner(msg) {
  const banner = document.getElementById('successBanner');
  banner.textContent = msg;
  banner.style.display = 'block';
}

function hideBanner() {
  document.getElementById('successBanner').style.display = 'none';
}

function showError(id) {
  document.getElementById(id).style.display = 'block';
}

function hideError(id) {
  document.getElementById(id).style.display = 'none';
}

// ── LOGIN ──
function handleLogin() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  hideError('loginError');
  hideBanner();

  const stored = JSON.parse(localStorage.getItem('mbUser'));

  if (!stored || stored.email !== email || stored.password !== password) {
    showError('loginError');
    return;
  }

  localStorage.setItem('mbLoggedIn', 'true');
  showBanner('Logged in! Redirecting...');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 900);
}

// ── SIGN UP ──
function handleSignup() {
  const name     = document.getElementById('signupName').value.trim();
  const email    = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();

  hideError('signupEmailError');
  hideError('signupPassError');
  hideBanner();

  let valid = true;

  if (!email.includes('@') || !email.includes('.')) {
    showError('signupEmailError');
    valid = false;
  }

  if (password.length < 6) {
    showError('signupPassError');
    valid = false;
  }

  if (!valid) return;

  localStorage.setItem('mbUser', JSON.stringify({ name, email, password }));
  localStorage.setItem('mbLoggedIn', 'true');

  showBanner('Account created! Redirecting...');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 900);
}

// ── AUTO-REDIRECT IF ALREADY LOGGED IN ──
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('mbLoggedIn') === 'true') {
    window.location.href = 'index.html';
  }
});

// ── SOCIAL LOGIN (simulated) ──
function socialLogin(provider) {
  const name = prompt(`Enter your name to continue with ${provider}:`);
  if (!name) return;
  const fakeEmail = name.toLowerCase().replace(/\s/g,'') + `@${provider.toLowerCase()}.com`;
  localStorage.setItem('mbUser', JSON.stringify({ name, email: fakeEmail, password: '', provider }));
  localStorage.setItem('mbLoggedIn', 'true');
  showBanner(`Signed in with ${provider}! Redirecting...`);
  setTimeout(() => { window.location.href = 'index.html'; }, 900);
}
