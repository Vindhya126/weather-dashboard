const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

async function getWeather(city) {
  try {
    weatherCard.innerHTML = "<p>Loading weather data...</p>";

    // Step 1: Get coordinates from city name
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
    );

    if (!geoResponse.ok) {
      throw new Error("Failed to fetch location data");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }

    const location = geoData.results[0];

    const latitude = location.latitude;
    const longitude = location.longitude;

    // Step 2: Fetch weather data
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`,
    );

    if (!weatherResponse.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const weatherData = await weatherResponse.json();

    displayWeather(location, weatherData);
  } catch (error) {
    weatherCard.innerHTML = `
      <p style="color:red;">
        ${error.message}
      </p>
    `;
  }
}

function displayWeather(location, data) {
  const current = data.current;

  weatherCard.innerHTML = `

        <div class="weather-icon">
            ☀️
        </div>

        <h2>
            ${location.name}, ${location.country}
        </h2>

        <div class="weather-metrics">

            <div class="metric-card">
                <h3>Temperature</h3>
                <p>${current.temperature_2m}°C</p>
            </div>

            <div class="metric-card">
                <h3>Humidity</h3>
                <p>${current.relative_humidity_2m}%</p>
            </div>

            <div class="metric-card">
                <h3>Wind</h3>
                <p>${current.wind_speed_10m} km/h</p>
            </div>

        </div>

    `;
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
