const routes = [
  {name: "Говерла", height: 2061, level: "середня"},
  {name: "Петрос", height: 2020, level: "висока"},
  {name: "Піп Іван Чорногірський", height: 2028, level: "висока"}
];
const container = document.querySelector("#routes");
function renderRoutes(level = "all") {
  container.replaceChildren();
  const visible = routes.filter(route =>
    level === "all" || route.level === level);
  visible.forEach(route => {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h2");
    title.textContent = route.name;
    const info = document.createElement("p");
    info.textContent = `Висота: ${route.height} м. Складність: ${route.level}`;
    const season = document.createElement("p");
    season.textContent = "Сезон: червень — вересень";
    card.append(title, info, season);
    container.append(card);
  });
  console.log("Маршрутів:", visible.length);
}
document.querySelector("#filter").addEventListener("change", event => {
  renderRoutes(event.target.value);
});
document.querySelector("#theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  console.log("Тему змінено");
});
document.querySelector("#form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#item");
  const value = input.value.trim();
  if (!value) return;
  const li = document.createElement("li");
  li.textContent = value;
  document.querySelector("#equipment").append(li);
  input.value = "";
  console.log("Додано:", value);
});
renderRoutes();
const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false); menu.focus();
  }
});
