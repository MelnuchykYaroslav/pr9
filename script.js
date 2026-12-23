const planetsInfo = [
  { key: "mercury", name: "Меркурій", distance: "57.9 млн км", moons: 0, fact: "Найменша планета Сонячної системи та найближча до Сонця." },
  { key: "venerus", name: "Венера", distance: "108.2 млн км", moons: 0, fact: "Найгарячіша планета через потужний парниковий ефект." },
  { key: "earth", name: "Земля", distance: "149.6 млн км", moons: 1, fact: "Єдина відома планета з рідкою водою та життям." },
  { key: "mars", name: "Марс", distance: "227.9 млн км", moons: 2, fact: "Має найвищу гору в Сонячній системі — вулкан Олімп." },
  { key: "jupiter", name: "Юпітер", distance: "778.5 млн км", moons: 95, fact: "Найбільша планета, відома своєю Великою червоною плямою." },
  { key: "saturn", name: "Сатурн", distance: "1.43 млрд км", moons: 146, fact: "Має вражаючу систему кілець із льоду та каміння." },
  { key: "uranus", name: "Уран", distance: "2.87 млрд км", moons: 28, fact: "Крижаний гігант, вісь обертання якого нахилена майже на 98°." },
  { key: "neptun", name: "Нептун", distance: "4.5 млрд км", moons: 16, fact: "Найвіддаленіша планета з найшвидшими вітрами до 2100 км/год." }
];

const planetImages = document.querySelectorAll('img[src*="planets/"]');
const cards = Array.from(planetImages).map(img => img.closest("article, section, div, li") || img.parentElement);

console.log("Знайдено карток планет:", cards.length);
console.table(planetsInfo);

const controlsBar = document.createElement("div");
controlsBar.className = "js-controls";

const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Пошук планети...";
searchInput.setAttribute("aria-label", "Пошук планети");

const themeBtn = document.createElement("button");
themeBtn.type = "button";
themeBtn.textContent = "Змінити тему";

const infoPanel = document.createElement("div");
infoPanel.className = "js-info-panel";
infoPanel.textContent = "Натисніть на будь-яку планету, щоб переглянути детальну інформацію.";

controlsBar.append(searchInput, themeBtn);

const mainContainer = document.querySelector("main") || document.body;
mainContainer.prepend(controlsBar, infoPanel);

function showPlanetDetails(srcPath) {
  const lowerSrc = srcPath.toLowerCase();
  const found = planetsInfo.find(p => lowerSrc.includes(p.key));

  infoPanel.innerHTML = "";
  if (!found) return;

  const title = document.createElement("h3");
  title.textContent = found.name;

  const stats = document.createElement("p");
  stats.textContent = `Відстань до Сонця: ${found.distance} | Кількість супутників: ${found.moons}`;

  const desc = document.createElement("p");
  desc.textContent = found.fact;

  infoPanel.append(title, stats, desc);
  console.log("Обрано планету:", found.name, found);
}

cards.forEach((card, index) => {
  const img = planetImages[index];
  card.style.cursor = "pointer";

  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("active-planet"));
    card.classList.add("active-planet");
    showPlanetDetails(img.getAttribute("src"));
  });

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-4px)";
    card.style.transition = "0.2s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  cards.forEach(card => {
    const isMatch = card.textContent.toLowerCase().includes(query);
    card.style.display = isMatch ? "" : "none";
  });
  console.log("Фільтр пошуку:", query);
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
  console.log("Перемкнено тему:", document.body.classList.contains("alt-theme"));
});

const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isOpen = navMenu.classList.contains('active');
    burgerBtn.textContent = isOpen ? '✕' : '☰';
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      burgerBtn.textContent = '☰';
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}
