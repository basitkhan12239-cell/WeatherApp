const API_KEY = "dd3cd3039ef2dd392466c83e5dbf7e4a";

const form = document.getElementById("searchForm");
const input = document.getElementById("cityInput");
const errorBox = document.getElementById("errorBox");
const loadingBox = document.getElementById("loadingBox");
const weatherResult = document.getElementById("weatherResult");
const emptyState = document.getElementById("emptyState");

function getWeatherEmoji(condition) {
  switch (condition.toLowerCase()) {
    case "rain":
    case "drizzle": return "🌧️";
    case "clear": return "☀️";
    case "clouds": return "☁️";
    case "snow": return "❄️";
    case "thunderstorm": return "⛈️";
    case "mist":
    case "fog":
    case "haze": return "🌫️";
    default: return "☀️";
  }
}

function hideAll() {
  errorBox.classList.add("hidden");
  loadingBox.classList.add("hidden");
  weatherResult.classList.add("hidden");
  emptyState.classList.add("hidden");
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const city = input.value.trim();
  if (!city) return;

  hideAll();
  loadingBox.classList.remove("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) {
      if (res.status === 404) throw new Error("City not found. Please check the name and try again.");
      if (res.status === 401) throw new Error("Invalid API key.");
      throw new Error("Something went wrong. Please try again.");
    }

    const data = await res.json();

    document.getElementById("location").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("weatherIcon").textContent = getWeatherEmoji(data.weather[0].main);
    document.getElementById("temp").innerHTML = `${Math.round(data.main.temp)}°<span>C</span>`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("feelsLike").textContent = ` ${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("windSpeed").textContent = data.wind.speed;

    hideAll();
    weatherResult.classList.remove("hidden");
  } catch (err) {
    hideAll();
    errorBox.textContent = err.message || "Failed to fetch weather data.";
    errorBox.classList.remove("hidden");
  }
});
