const jours = etapes.flatMap(etape => etape.jours);
const trajets = jours.filter(jour => jour.trajet);
const distance = trajets.reduce((total, jour) => total + jour.km, 0);
const kilometres = `${distance.toLocaleString("fr-FR")} km`;
document.querySelector("#distance").textContent = `≈ ${kilometres}`;
document.querySelector("#km").textContent = kilometres;
document.querySelector("#temps").textContent = duree(trajets.reduce((total, jour) => total + jour.minutes, 0));

function duree(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const reste = minutes % 60;
  return `${Math.floor(minutes / 60)} h${reste ? ` ${String(reste).padStart(2, "0")}` : ""}`;
}

function lieux(jour) {
  return jour.allerRetour ? [...jour.trajet, jour.trajet[0]] : jour.trajet;
}

function nomLieu(lieu) {
  return lieu.split(",")[0];
}

function lienLieu(lieu) {
  return `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}">${nomLieu(lieu)}</a>`;
}

document.querySelector("#trajets tbody").innerHTML = trajets.map(jour => {
  const numero = jours.indexOf(jour) + 1;
  const parcours = lieux(jour);
  const depart = parcours[0];
  const arrivee = parcours.at(-1);
  const via = parcours.slice(1, -1);
  const params = new URLSearchParams({ api: 1, origin: depart, destination: arrivee, travelmode: "driving" });
  if (via.length) params.set("waypoints", via.join("|"));
  return `<tr>
    <th scope="row">J${numero}</th>
    <td>${lienLieu(depart)}</td>
    <td>${via.length ? `<div class="muted">via ${via.map(lienLieu).join(" → ")}</div>` : ""}
      ${lienLieu(arrivee)}${jour.allerRetour ? " (retour)" : ""}</td>
    <td>${jour.km} km</td><td>${duree(jour.minutes)}</td>
    <td><a href="https://www.google.com/maps/dir/?${params}" aria-label="Itinéraire du jour ${numero} sur Google Maps">Itinéraire</a></td>
  </tr>`;
}).join("");

const voyageurs = 4;
const nuits = type => jours.filter(jour => jour.nuit?.startsWith(type)).length;
const joursLocation = jours.indexOf(trajets.at(-1)) - jours.indexOf(trajets[0]) + 1;
const litres = Math.ceil(distance * 1.1 * 10 / 100);
const depenses = [
  ["Vols Paris → San Francisco et Los Angeles → Paris", "billets", voyageurs, 1100],
  ["Airbnb pour quatre", "nuits", nuits("Airbnb"), 250],
  ["Motel, une chambre à deux grands lits", "nuits", nuits("Motel"), 200],
  ["Repas et courses", "journées-personnes", jours.length * voyageurs, 45],
  ["Location du SUV, assurance et aller simple", "jours", joursLocation, 95],
  ["Essence à 10 L/100 km, détours inclus (+10 %)", "L", litres, 1.20],
  ["Parkings et péages", "forfait", 1, 200],
  ["Transports locaux et ferry", "adultes", voyageurs, 60],
  ["ESTA si éligibles", "demandes", voyageurs, 45],
  ["Assurance voyage", "adultes", voyageurs, 90],
  ["Parcs nationaux (pass non-résident)", "pass", 1, 250],
  ["Visites guidées à Antelope Canyon et Monument Valley", "adultes", voyageurs, 190],
  ["Alcatraz, vélos, Neon Museum et spectacle", "adultes", voyageurs, 260],
];
const euros = montant => montant.toLocaleString("fr-FR", {
  style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(montant) ? 0 : 2,
});
let sousTotal = 0;
document.querySelector("#budget tbody").innerHTML = depenses.map(([poste, unite, quantite, prix]) => {
  const montant = quantite * prix;
  sousTotal += montant;
  return `<tr><th scope="row">${poste}</th><td>${quantite} ${unite} × ${euros(prix)}</td><td>${euros(montant)}</td></tr>`;
}).join("");
const reserve = Math.ceil(sousTotal * 0.1);
const total = sousTotal + reserve;
document.querySelector("#sous-total").textContent = euros(sousTotal);
document.querySelector("#reserve").textContent = euros(reserve);
document.querySelector("#total").textContent = euros(total);
document.querySelector("#moyenne").textContent = euros(total / voyageurs);

const nav = document.querySelector("nav");
const menu = document.querySelector(".menu");
function afficherMenu(ouvert) {
  nav.classList.toggle("open", ouvert);
  menu.setAttribute("aria-expanded", ouvert);
}
menu.onclick = () => afficherMenu(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) afficherMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") afficherMenu(false);
});

const liens = [...nav.querySelectorAll("a")];
function marquerSection() {
  const enBas = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const actif = enBas ? liens.at(-1) : liens.findLast(lien =>
    document.querySelector(lien.hash).getBoundingClientRect().top <= 110
  );
  for (const lien of liens) {
    if (lien === actif) lien.setAttribute("aria-current", "location");
    else lien.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", marquerSection, { passive: true });
marquerSection();

const grille = document.querySelector("#stages");
const vues = document.querySelectorAll(".switch button");
vues.forEach((bouton, index) => {
  bouton.onclick = () => {
    grille.classList.toggle("list", index === 1);
    vues.forEach(vue => vue.setAttribute("aria-pressed", vue === bouton));
  };
});

function icone(nom) {
  return `<svg aria-hidden="true"><use href="#${nom}"/></svg>`;
}

function periode(etape) {
  const debut = jours.indexOf(etape.jours[0]) + 1;
  const fin = debut + etape.jours.length - 1;
  return debut === fin ? `Jour ${debut}` : `Jours ${debut} à ${fin}`;
}

const carte = document.querySelector(".map");
const liste = document.querySelector("#stops");
const points = [[68, 139], [173, 160], [223, 151], [400, 251], [502, 160],
  [594, 207], [510, 256], [413, 309], [239, 347]];

etapes.forEach((etape, i) => {
  const ouvrir = () => afficherEtape(i);
  const fiche = document.createElement("button");
  fiche.className = "card";
  fiche.innerHTML = `
    <span class="artwork"><img src="images/${etape.image}.svg" alt=""><span>${periode(etape)}</span></span>
    <span class="description"><strong>${etape.titre}</strong><span>${icone("pin")}${etape.region}</span></span>
    ${icone("arrow")}`;
  fiche.onclick = ouvrir;
  grille.append(fiche);

  const point = document.createElement("button");
  point.textContent = i + 1;
  point.title = etape.titre;
  point.setAttribute("aria-label", `${i + 1} ${etape.titre}`);
  point.style.left = `${points[i][0] / 640 * 100}%`;
  point.style.top = `${points[i][1] / 426 * 100}%`;
  point.onclick = ouvrir;
  carte.append(point);

  const ligne = document.createElement("li");
  ligne.innerHTML = `<button><span>${i + 1}</span>${etape.titre}${icone("arrow")}</button>`;
  ligne.firstElementChild.onclick = ouvrir;
  liste.append(ligne);
});

function programmeJour(jour) {
  const numero = jours.indexOf(jour) + 1;
  return `<article>
    <p class="kicker">Jour ${numero} · ${numero === 1 ? "1ᵉʳ" : numero} juillet</p>
    <h3>${jour.titre}</h3>
    ${jour.trajet ? `<p class="drive">${icone("car")}${lieux(jour).map(nomLieu).join(" → ")} · ${jour.km} km · ≈ ${duree(jour.minutes)}</p>` : ""}
    <p>${jour.programme}</p>
    <p class="stay">${icone("bed")}${jour.nuit || "Départ de Los Angeles · Pas de nuit sur place"}</p>
  </article>`;
}

const dialogue = document.querySelector("#stage");
document.querySelectorAll("dialog").forEach(fenetre => {
  fenetre.querySelector(".close").onclick = () => fenetre.close();
});

function afficherEtape(i) {
  const etape = etapes[i];
  const contenu = dialogue.querySelector("#program");
  contenu.innerHTML = `
    <p class="kicker">Étape ${i + 1} / ${etapes.length} · ${periode(etape)}</p>
    <h2 id="stage-title">${etape.titre}</h2>
    ${etape.jours.map(programmeJour).join("")}
    <div class="actions">
      <button class="btn" ${i === 0 ? "disabled" : ""}>Précédente</button>
      <button class="btn primary">${i === etapes.length - 1 ? "Terminer" : "Étape suivante"}</button>
    </div>`;
  contenu.querySelectorAll("article").forEach((article, index) => {
    const bouton = document.createElement("button");
    bouton.className = "write";
    bouton.innerHTML = `${icone("book")}Écrire dans mon carnet`;
    bouton.onclick = () => ouvrirCarnet(jours.indexOf(etape.jours[index]));
    article.append(bouton);
  });
  const [precedent, suivant] = contenu.querySelectorAll(".actions button");
  precedent.onclick = () => afficherEtape(i - 1);
  suivant.onclick = () => i === etapes.length - 1 ? dialogue.close() : afficherEtape(i + 1);
  dialogue.showModal();
  dialogue.querySelector(".close").focus();
  dialogue.scrollTop = 0;
}

const carnet = document.querySelector("#journal");
const selecteur = document.querySelector("#day");
const note = document.querySelector("#note");
const statut = document.querySelector("#status");
const notes = [];
const cle = index => `cap-ouest-2028-07-${index + 1}`;
const avertissement = "Stockage indisponible. Les dernières modifications seront perdues en quittant la page. Imprimez votre carnet pour les conserver.";

jours.forEach((jour, index) => {
  selecteur.add(new Option(`Jour ${index + 1} — ${jour.titre}`, index));
  try {
    notes[index] = localStorage.getItem(cle(index)) || "";
  } catch {
    statut.textContent = avertissement;
  }
});

function afficherJour() {
  const index = selecteur.selectedIndex;
  document.querySelector("#recap").innerHTML = programmeJour(jours[index]);
  note.value = notes[index] || "";
  if (statut.textContent !== avertissement) {
    statut.textContent = "Sauvegarde automatique dans ce navigateur uniquement.";
  }
}

function ouvrirCarnet(index) {
  selecteur.selectedIndex = index;
  afficherJour();
  carnet.showModal();
  carnet.scrollTop = 0;
}

document.querySelector(".journal").onclick = () => ouvrirCarnet(selecteur.selectedIndex);
selecteur.onchange = afficherJour;
note.oninput = () => {
  const index = selecteur.selectedIndex;
  notes[index] = note.value;
  try {
    if (note.value) localStorage.setItem(cle(index), note.value);
    else localStorage.removeItem(cle(index));
    if (statut.textContent !== avertissement) statut.textContent = "Notes enregistrées dans ce navigateur uniquement.";
  } catch {
    statut.textContent = avertissement;
  }
};

document.querySelector("#print").onclick = () => window.print();
window.addEventListener("beforeprint", () => {
  const pages = document.querySelector("#paper div");
  pages.innerHTML = jours.map(programmeJour).join("");
  if (carnet.open) {
    pages.querySelectorAll("article").forEach((article, index) => {
      if (!notes[index]) return;
      const souvenir = document.createElement("p");
      souvenir.textContent = notes[index];
      souvenir.className = "memory";
      article.append(souvenir);
    });
  }
});
window.addEventListener("afterprint", () => document.querySelector("#paper div").replaceChildren());
