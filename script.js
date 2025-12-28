const API_KEY = "d2d9fc4915d644f287c153523252112";

let unit = "C";
let lastCity = "";

const cityInput = document.getElementById("cityInput");
const suggestions = document.getElementById("suggestions");
const weatherBox = document.getElementById("weather");
const loader = document.getElementById("loader");
const status = document.getElementById("status");

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const condEl = document.getElementById("condition");
const humEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const emojiEl = document.getElementById("emoji");
const bg = document.querySelector(".bg");

/* Auto Suggest */
cityInput.addEventListener("input", async () => {
  const q = cityInput.value;
  if (q.length < 2) return suggestions.innerHTML = "";

  const res = await fetch(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${q}`);
  const data = await res.json();

  suggestions.innerHTML = "";
  data.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.name}, ${c.country}`;
    li.onclick = () => {
      cityInput.value = c.name;
      suggestions.innerHTML = "";
      getWeather(c.name);
    };
    suggestions.appendChild(li);
  });
});

/* Weather Fetch */
async function getWeather(city) {
  lastCity = city;
  loader.classList.remove("hidden");
  weatherBox.classList.add("hidden");
  status.textContent = "Loading weather...";

  const res = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
  );
  const data = await res.json();

  loader.classList.add("hidden");
  weatherBox.classList.remove("hidden");
  status.textContent = "Live weather updated";

  cityEl.textContent = data.location.name;
  updateTemp(data.current);
  condEl.textContent = data.current.condition.text;
  humEl.textContent = data.current.humidity;
  windEl.textContent = data.current.wind_kph;

  setEmoji(data.current.condition.text);
  setBG(data.current.temp_c, data.current.is_day);
}

/* Temp Unit */
document.getElementById("unitBtn").onclick = () => {
  unit = unit === "C" ? "F" : "C";
  document.getElementById("unitBtn").textContent = unit === "C" ? "°F" : "°C";
  if (lastCity) getWeather(lastCity);
};

function updateTemp(cur) {
  tempEl.textContent = unit === "C"
    ? `${cur.temp_c} °C`
    : `${cur.temp_f} °F`;
}

/* Emoji Logic */
function setEmoji(text) {
  if (text.includes("rain")) emojiEl.textContent = "🌧️";
  else if (text.includes("cloud")) emojiEl.textContent = "☁️";
  else if (text.includes("snow")) emojiEl.textContent = "❄️";
  else emojiEl.textContent = "☀️";
}

/* Background */
function setBG(temp, isDay) {
  if (!isDay) bg.style.background = "linear-gradient(135deg,#0f2027,#203a43)";
  else if (temp < 15) bg.style.background = "linear-gradient(135deg,#74ebd5,#acb6e5)";
  else if (temp < 30) bg.style.background = "linear-gradient(135deg,#56ccf2,#2f80ed)";
  else bg.style.background = "linear-gradient(135deg,#f12711,#f5af19)";
}
