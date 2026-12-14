// -------------------------------------
// 1. Datum formatieren
// -------------------------------------
function formatDate(date) {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = days[date.getDay()];

  let hours = date.getHours();
  if (hours < 10) hours = `0${hours}`;

  let minutes = date.getMinutes();
  if (minutes < 10) minutes = `0${minutes}`;

  return `${day} ${hours}:${minutes}`;
}

// -------------------------------------
// 2. Datum auf der Seite anzeigen
// -------------------------------------
let now = new Date();
let currentDateElement = document.querySelector("#current-date");
currentDateElement.innerHTML = formatDate(now);

// -------------------------------------
// 3. Stadt ändern, wenn man sucht
// -------------------------------------
function searchCity(event) {
  event.preventDefault();

  let searchInput = document.querySelector('input[type="search"]');
  let cityElement = document.querySelector("h1");

  cityElement.innerHTML = searchInput.value;
}

// -------------------------------------
// 4. Formular aktivieren
// -------------------------------------
let form = document.querySelector("form");
form.addEventListener("submit", searchCity);
