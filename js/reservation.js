const VOITURES = [
  { id: 1, nom: "Chery Tiggo 4", marque: "Chery", categorie: "SUV", prix: 130, places: 5, carburant: "Essence", transmission: "Automatique", image: "images/cherry.jpg", disponible: true },
  { id: 2, nom: "Mercedes CLA", marque: "Mercedes", categorie: "Compacte", prix: 180, places: 5, carburant: "Essence", transmission: "Automatique", image: "images/claamg.jpg", disponible: true },
  { id: 3, nom: "Renault Clio 4", marque: "Renault", categorie: "Citadine", prix: 65, places: 5, carburant: "Diesel", transmission: "Manuelle", image: "images/clio4.jpg", disponible: true },
  { id: 4, nom: "Fiat 500", marque: "Fiat", categorie: "Citadine", prix: 70, places: 4, carburant: "Essence", transmission: "Manuelle", image: "images/fiat 500.jpg", disponible: true },
  { id: 5, nom: "Hyundai i10", marque: "Hyundai", categorie: "Économique", prix: 45, places: 4, carburant: "Essence", transmission: "Manuelle", image: "images/i10.jpg", disponible: true },
  { id: 6, nom: "Hyundai i20", marque: "Hyundai", categorie: "Citadine", prix: 75, places: 5, carburant: "Essence", transmission: "Automatique", image: "images/i20.jpg", disponible: true },
  { id: 7, nom: "Seat Ibiza", marque: "Seat", categorie: "Citadine", prix: 85, places: 5, carburant: "Essence", transmission: "Manuelle", image: "images/ibiza.jpg", disponible: true },
  { id: 8, nom: "Kia Rio", marque: "Kia", categorie: "Citadine", prix: 70, places: 5, carburant: "Essence", transmission: "Manuelle", image: "images/kiario.jpg", disponible: true },
  { id: 9, nom: "Mahindra KUV100", marque: "Mahindra", categorie: "SUV", prix: 60, places: 5, carburant: "Diesel", transmission: "Manuelle", image: "images/mahindra.jpg", disponible: true },
  { id: 10, nom: "Skoda Fabia", marque: "Skoda", categorie: "Citadine", prix: 80, places: 5, carburant: "Essence", transmission: "Automatique", image: "images/scoda.jpg", disponible: true },
  { id: 11, nom: "Seat Leon", marque: "Seat", categorie: "Compacte", prix: 110, places: 5, carburant: "Diesel", transmission: "Automatique", image: "images/seatleon.jpg", disponible: true },
  { id: 12, nom: "Kia Sportage", marque: "Kia", categorie: "SUV", prix: 160, places: 5, carburant: "Diesel", transmission: "Automatique", image: "images/sportage.jpg", disponible: true }
];

function createId(list) {
  let maxId = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id > maxId) {
      maxId = list[i].id;
    }
  }
  return maxId + 1;
}

document.addEventListener('DOMContentLoaded', function() {
  const selVoiture = document.getElementById('voiture');
  const nomInput = document.getElementById('nom');
  const emailInput = document.getElementById('email');
  const telInput = document.getElementById('tel');
  const dateDebut = document.getElementById('dateDebut');
  const dateFin = document.getElementById('dateFin');
  const totalDiv = document.getElementById('total');
  const resForm = document.getElementById('resForm');
  const lieuSelect = document.getElementById('lieu');
  const resError = document.getElementById('resError');
  const resOk = document.getElementById('resOk');

  if (!selVoiture || !resForm) return;

  selVoiture.innerHTML = '';
  for (let i = 0; i < VOITURES.length; i++) {
    const v = VOITURES[i];
    if (v.disponible) {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.dataset.prix = v.prix;
      opt.textContent = v.nom + ' — ' + v.prix + ' DT / jour';
      selVoiture.appendChild(opt);
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  const urlId = urlParams.get('id');
  if (urlId) {
    selVoiture.value = urlId;
  }

  const today = new Date().toISOString().split('T')[0];
  dateDebut.min = today;
  dateFin.min = today;

  nomInput.addEventListener('input', function() {
    nomInput.value = nomInput.value.replace(/[0-9]/g, '');
  });

  telInput.addEventListener('input', function() {
    telInput.value = telInput.value.replace(/[^0-9]/g, '').slice(0, 8);
  });

  function showError(message, field) {
    resOk.classList.add('d-none');
    resError.textContent = message;
    resError.classList.remove('d-none');
    if (field) field.focus();
  }

  function calculTotal() {
    if (!selVoiture.selectedOptions.length) return;
    const prix = parseFloat(selVoiture.selectedOptions[0].dataset.prix);
    if (!dateDebut.value || !dateFin.value) {
      totalDiv.textContent = "Total estimé : —";
      return;
    }
    const d1 = new Date(dateDebut.value);
    const d2 = new Date(dateFin.value);
    const jours = Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    if (jours > 0) {
      totalDiv.textContent = "Total estimé : " + (jours * prix) + " DT (" + jours + " jour(s))";
    } else {
      totalDiv.textContent = "Dates invalides (la date de fin doit être après la date de début)";
    }
  }

  dateDebut.addEventListener('change', function() {
    dateFin.min = dateDebut.value;
    if (dateFin.value && dateFin.value <= dateDebut.value) {
      dateFin.value = '';
    }
    calculTotal();
  });

  dateFin.addEventListener('change', calculTotal);
  selVoiture.addEventListener('change', calculTotal);
  calculTotal();

  resForm.addEventListener('submit', function(e) {
    e.preventDefault();
    resError.classList.add('d-none');

    const nomVal = nomInput.value.trim();
    if (!/^[a-zA-ZÀ-ÿ\s'-]{2,}$/.test(nomVal)) {
      showError("Le nom doit contenir uniquement des lettres (au moins 2 caractères).", nomInput);
      return;
    }

    const emailVal = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showError("Veuillez saisir une adresse email valide.", emailInput);
      return;
    }

    const telVal = telInput.value.trim();
    if (!/^[0-9]{8}$/.test(telVal)) {
      showError("Le numéro de téléphone doit comporter exactement 8 chiffres.", telInput);
      return;
    }

    if (!dateDebut.value || dateDebut.value < today) {
      showError("La date de début ne peut pas être dans le passé.", dateDebut);
      return;
    }

    if (!dateFin.value || dateFin.value <= dateDebut.value) {
      showError("La date de fin doit être postérieure à la date de début.", dateFin);
      return;
    }

    const list = JSON.parse(sessionStorage.getItem('reservations') || '[]');
    const reservation = {
      id: createId(list),
      voitureId: parseInt(selVoiture.value, 10),
      voiture: selVoiture.options[selVoiture.selectedIndex].text,
      nom: nomVal,
      email: emailVal,
      tel: "+216 " + telVal,
      dateDebut: dateDebut.value,
      dateFin: dateFin.value,
      lieu: lieuSelect.value,
      total: totalDiv.textContent,
      status: "Pending",
      dateCreation: new Date().toISOString()
    };

    list.push(reservation);
    sessionStorage.setItem('reservations', JSON.stringify(list));

    resOk.textContent = "Réservation enregistrée avec succès ! Numéro : #" + reservation.id + " (Statut : Pending).";
    resOk.classList.remove('d-none');

    resForm.reset();
    dateDebut.min = today;
    dateFin.min = today;
    totalDiv.textContent = "Total estimé : —";
  });
});
