const jours = etapes.flatMap(etape => etape.jours);
const distance = jours.reduce((total, jour) => total + (jour.km || 0), 0);
document.querySelector("#distance").textContent = `≈ ${distance.toLocaleString("fr-FR")} km`;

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
    ${jour.trajet ? `<p class="drive">${icone("car")}${jour.trajet} · ${jour.km} km · ≈ ${jour.duree}</p>` : ""}
    <p>${jour.programme}</p>
    <p class="stay">${icone("bed")}${jour.nuit || "Départ de Los Angeles · Pas de nuit sur place"}</p>
  </article>`;
}

const dialogue = document.querySelector("#stage");
dialogue.querySelector(".close").onclick = () => dialogue.close();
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
  const [precedent, suivant] = contenu.querySelectorAll("button");
  precedent.onclick = () => afficherEtape(i - 1);
  suivant.onclick = () => i === etapes.length - 1 ? dialogue.close() : afficherEtape(i + 1);
  dialogue.showModal();
  dialogue.querySelector(".close").focus();
  dialogue.scrollTop = 0;
}
