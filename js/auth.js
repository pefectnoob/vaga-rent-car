function register() {
  const rNom = document.getElementById('rNom');
  const rEmail = document.getElementById('rEmail');
  const rPwd = document.getElementById('rPwd');

  if (!rNom || !rEmail || !rPwd) return;

  const nom = rNom.value.trim();
  const email = rEmail.value.trim();
  const pwd = rPwd.value.trim();

  if (!nom || !email || !pwd) {
    alert("Tous les champs sont requis.");
    return;
  }

  if (!/^[a-zA-ZÀ-ÿ\s'-]{2,}$/.test(nom)) {
    alert("Le nom ne doit contenir que des lettres.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Veuillez saisir une adresse email valide.");
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.find(x => x.email === email)) {
    alert("Cet email est déjà utilisé.");
    return;
  }

  users.push({ nom, email, pwd });
  localStorage.setItem('users', JSON.stringify(users));
  alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
  location.reload();
}

function login() {
  const lEmail = document.getElementById('lEmail');
  const lPwd = document.getElementById('lPwd');

  if (!lEmail || !lPwd) return;

  const email = lEmail.value.trim();
  const pwd = lPwd.value.trim();

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const u = users.find(x => x.email === email && x.pwd === pwd);

  if (!u) {
    alert("Identifiants incorrects.");
    return;
  }

  sessionStorage.setItem('currentUser', JSON.stringify(u));
  alert("Bienvenue " + u.nom);
  window.location.href = 'index.html';
}

function logout() {
  sessionStorage.removeItem('currentUser');
  location.reload();
}

window.addEventListener('DOMContentLoaded', () => {
  const rNom = document.getElementById('rNom');
  if (rNom) {
    rNom.addEventListener('input', () => {
      rNom.value = rNom.value.replace(/[0-9]/g, '');
    });
  }

  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const authLinks = document.querySelectorAll('#authLink, .auth-slot');
  authLinks.forEach(authLink => {
    if (user) {
      authLink.innerHTML = `<span class="me-2 text-dark fw-semibold small">Bonjour, ${user.nom}</span><button class="btn btn-outline-danger btn-sm" onclick="logout()">Déconnexion</button>`;
    } else {
      authLink.innerHTML = `<a href="login.html" class="btn btn-outline-dark btn-sm">Connexion</a>`;
    }
  });
});
