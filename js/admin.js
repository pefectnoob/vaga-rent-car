function checkAdminAuth() {
  if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin.html';
    return false;
  }
  return true;
}

function adminLogout() {
  sessionStorage.removeItem('adminLoggedIn');
  window.location.href = 'admin.html';
}

function cleanText(text) {
  if (!text) return '';
  return String(text).replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function showSection(name) {
  const sections = document.querySelectorAll('.admin-section');
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.add('d-none');
  }

  const target = document.getElementById('section-' + name);
  if (target) {
    target.classList.remove('d-none');
  }

  const links = document.querySelectorAll('#adminMenu .nav-link');
  for (let i = 0; i < links.length; i++) {
    if (links[i].dataset.section === name) {
      links[i].classList.add('active');
    } else {
      links[i].classList.remove('active');
    }
  }
}

function changerStatut(id, nouveauStatut) {
  const reservations = JSON.parse(sessionStorage.getItem('reservations') || '[]');

  for (let i = 0; i < reservations.length; i++) {
    if (reservations[i].id === id) {
      const statutActuel = reservations[i].status || 'Pending';
      if (statutActuel !== 'Pending') {
        return;
      }
      reservations[i].status = nouveauStatut;
      break;
    }
  }

  sessionStorage.setItem('reservations', JSON.stringify(reservations));
  chargerDashboard();
}

function accepterRes(id) {
  changerStatut(id, 'Accepted');
}

function refuserRes(id) {
  changerStatut(id, 'Denied');
}

function changerLecture(id) {
  const messages = JSON.parse(localStorage.getItem('messages') || '[]');

  for (let i = 0; i < messages.length; i++) {
    if (messages[i].id === id) {
      messages[i].read = !messages[i].read;
      break;
    }
  }

  localStorage.setItem('messages', JSON.stringify(messages));
  chargerDashboard();
}

function supprimerMsg(id) {
  if (!confirm("Voulez-vous vraiment supprimer ce message ?")) {
    return;
  }

  const messages = JSON.parse(localStorage.getItem('messages') || '[]');
  const nouvelleListe = messages.filter(function(m) {
    return m.id !== id;
  });

  localStorage.setItem('messages', JSON.stringify(nouvelleListe));
  chargerDashboard();
}

function chargerDashboard() {
  if (!checkAdminAuth()) return;

  const reservations = JSON.parse(sessionStorage.getItem('reservations') || '[]');
  const messages = JSON.parse(localStorage.getItem('messages') || '[]');

  document.getElementById('countRes').textContent = reservations.length;
  document.getElementById('countMsg').textContent = messages.length;

  const tbRes = document.getElementById('tbRes');
  if (reservations.length === 0) {
    tbRes.innerHTML = '<tr><td colspan="9" class="text-center text-muted">Aucune réservation enregistrée.</td></tr>';
  } else {
    let htmlRes = '';
    for (let i = 0; i < reservations.length; i++) {
      const r = reservations[i];
      const status = r.status || 'Pending';

      let badge = '<span class="badge bg-warning text-dark">Pending</span>';
      if (status === 'Accepted') {
        badge = '<span class="badge bg-success">Accepted</span>';
      } else if (status === 'Denied') {
        badge = '<span class="badge bg-danger">Denied</span>';
      }

      let actions = '<span class="text-muted small">Traitée</span>';
      if (status === 'Pending') {
        actions =
          '<button type="button" class="btn btn-success btn-sm me-1" onclick="accepterRes(' + Number(r.id) + ')">Accepter</button>' +
          '<button type="button" class="btn btn-danger btn-sm" onclick="refuserRes(' + Number(r.id) + ')">Refuser</button>';
      }

      htmlRes +=
        '<tr>' +
          '<td>#' + cleanText(r.id) + '</td>' +
          '<td><strong>' + cleanText(r.nom) + '</strong><br><small class="text-muted">' + cleanText(r.email) + '</small></td>' +
          '<td>' + cleanText(r.tel) + '</td>' +
          '<td>' + cleanText(r.voiture) + '</td>' +
          '<td>' + cleanText(r.dateDebut) + ' au ' + cleanText(r.dateFin) + '</td>' +
          '<td>' + cleanText(r.lieu) + '</td>' +
          '<td>' + cleanText(r.total) + '</td>' +
          '<td>' + badge + '</td>' +
          '<td>' + actions + '</td>' +
        '</tr>';
    }
    tbRes.innerHTML = htmlRes;
  }

  const tbMsg = document.getElementById('tbMsg');
  if (messages.length === 0) {
    tbMsg.innerHTML = '<tr><td colspan="7" class="text-center text-muted">Aucun message enregistré.</td></tr>';
  } else {
    let htmlMsg = '';
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      const estLu = Boolean(m.read);
      const rowClass = estLu ? '' : 'table-warning';
      const etatBadge = estLu
        ? '<span class="badge bg-secondary">Lu</span>'
        : '<span class="badge bg-primary">Non lu</span>';
      const btnText = estLu ? 'Marquer non lu' : 'Marquer lu';

      htmlMsg +=
        '<tr class="' + rowClass + '">' +
          '<td>' + etatBadge + '</td>' +
          '<td><small>' + cleanText(m.date || '—') + '</small></td>' +
          '<td><strong>' + cleanText(m.nom) + '</strong></td>' +
          '<td>' + cleanText(m.email) + '</td>' +
          '<td>' + cleanText(m.sujet || 'Sans sujet') + '</td>' +
          '<td>' + cleanText(m.message) + '</td>' +
          '<td>' +
            '<button type="button" class="btn btn-outline-primary btn-sm me-1" onclick="changerLecture(' + Number(m.id) + ')">' + btnText + '</button>' +
            '<button type="button" class="btn btn-outline-danger btn-sm" onclick="supprimerMsg(' + Number(m.id) + ')">Supprimer</button>' +
          '</td>' +
        '</tr>';
    }
    tbMsg.innerHTML = htmlMsg;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  chargerDashboard();
});
