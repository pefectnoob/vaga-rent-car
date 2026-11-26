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

function afficher(liste) {
  const c = document.getElementById('carsList');
  if (!c) return;
  c.innerHTML = '';

  if (!liste.length) {
    c.innerHTML = '<div class="col-12"><div class="alert alert-warning text-center">Aucun véhicule ne correspond à vos critères de recherche.</div></div>';
    return;
  }

  liste.forEach(v => {
    c.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm border-0">
          <img src="${v.image}" class="card-img-top" style="height:190px;object-fit:cover;" alt="${v.nom}">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h6 class="fw-bold mb-0">${v.nom}</h6>
              <span class="badge bg-secondary">${v.categorie}</span>
            </div>
            <p class="small text-muted mb-2">${v.carburant} • ${v.transmission} • ${v.places} places</p>
            <p class="text-warning fw-bold fs-5 mb-3">${v.prix} DT <span class="fs-6 text-muted fw-normal">/ jour</span></p>
            <div class="mt-auto">
              ${v.disponible
                ? `<a href="reservation.html?id=${v.id}" class="btn btn-dark btn-sm w-100 fw-bold">Réserver ce véhicule</a>`
                : `<button class="btn btn-secondary btn-sm w-100" disabled>Indisponible</button>`}
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

function filtrer() {
  const searchInput = document.getElementById('search');
  const filterCat = document.getElementById('filterCat');
  const maxPriceInput = document.getElementById('maxPrice');
  if (!searchInput || !filterCat || !maxPriceInput) return;

  const searchVal = searchInput.value.toLowerCase().trim();
  const catVal = filterCat.value;

  if (maxPriceInput.value !== "" && parseFloat(maxPriceInput.value) < 0) {
    maxPriceInput.value = 0;
  }

  const maxP = parseFloat(maxPriceInput.value);

  const res = VOITURES.filter(v => {
    const matchSearch = v.nom.toLowerCase().includes(searchVal) || v.marque.toLowerCase().includes(searchVal);
    const matchCat = !catVal || v.categorie === catVal;
    const matchPrice = isNaN(maxP) || v.prix <= maxP;
    return matchSearch && matchCat && matchPrice;
  });

  afficher(res);
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search');
  const filterCat = document.getElementById('filterCat');
  const maxPriceInput = document.getElementById('maxPrice');

  if (searchInput) searchInput.addEventListener('input', filtrer);
  if (filterCat) filterCat.addEventListener('change', filtrer);
  if (maxPriceInput) maxPriceInput.addEventListener('input', filtrer);

  afficher(VOITURES);
});
