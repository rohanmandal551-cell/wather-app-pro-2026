const API_KEY = "c20ff17874b5f92a00dd4d27df213b98";
const input = document.getElementById("cityInput");
const weatherBox = document.getElementById("weather");
const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const statusEl = document.getElementById("status");

async function getWeather(city) {
  statusEl.textContent = "Loading...";
  weatherBox.classList.add("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      statusEl.textContent = data.message;
      return;
    }

    cityEl.textContent = data.name;
    tempEl.textContent = `${data.main.temp} °C`;
    conditionEl.textContent = data.weather[0].description;
    humidityEl.textContent = data.main.humidity;
    windEl.textContent = data.wind.speed;

    weatherBox.classList.remove("hidden");
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = "Error fetching data";
    console.error(err);
  }
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    getWeather(input.value.trim());
  }
});
