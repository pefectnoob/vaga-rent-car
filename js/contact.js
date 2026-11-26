function createMessageId(list) {
  let id = Date.now();
  while (list.some(function(item) { return item.id === id; })) {
    id++;
  }
  return id;
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  const okMsg = document.getElementById('ok');
  const errMsg = document.getElementById('cError');
  const cNom = document.getElementById('cNom');
  const cEmail = document.getElementById('cEmail');
  const cSujet = document.getElementById('cSujet');
  const cMsg = document.getElementById('cMsg');

  if (!form) return;

  cNom.addEventListener('input', function() {
    cNom.value = cNom.value.replace(/[0-9]/g, '');
  });

  function showContactError(message, field) {
    okMsg.classList.add('d-none');
    errMsg.textContent = message;
    errMsg.classList.remove('d-none');
    if (field) field.focus();
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    errMsg.classList.add('d-none');

    const nom = cNom.value.trim();
    const email = cEmail.value.trim();
    const sujet = cSujet.value.trim();
    const message = cMsg.value.trim();

    if (!/^[a-zA-ZÀ-ÿ\s'-]{2,}$/.test(nom)) {
      showContactError("Le nom doit contenir uniquement des lettres (au moins 2 caractères).", cNom);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showContactError("Veuillez saisir une adresse email valide.", cEmail);
      return;
    }

    if (sujet.length < 3) {
      showContactError("Veuillez saisir un sujet (au moins 3 caractères).", cSujet);
      return;
    }

    if (message.length < 10) {
      showContactError("Le message doit contenir au moins 10 caractères.", cMsg);
      return;
    }

    const liste = JSON.parse(localStorage.getItem('messages') || '[]');
    const nouveauMessage = {
      id: createMessageId(liste),
      nom: nom,
      email: email,
      sujet: sujet,
      message: message,
      date: new Date().toLocaleString('fr-FR'),
      read: false
    };

    liste.push(nouveauMessage);
    localStorage.setItem('messages', JSON.stringify(liste));

    okMsg.classList.remove('d-none');
    setTimeout(function() {
      okMsg.classList.add('d-none');
    }, 5000);

    form.reset();
  });
});
