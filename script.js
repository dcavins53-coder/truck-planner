const citySelect = document.getElementById("city");
const daysInput = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusEl = document.getElementById("status");
const resultsList = document.getElementById("results");

// Map Open-Meteo WMO weather codes to readable labels
const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

async function fetchForecast() {
  const coords = citySelect.value; // e.g., "latitude=30.82&longitude=-92.66"
  const cityName = citySelect.options[citySelect.selectedIndex].text;
  const days = daysInput.value;

  statusEl.textContent = `Loading ${days}-day forecast for ${cityName}...`;
  statusEl.className = "fw-bold text-secondary";
  resultsList.textContent = "";
  forecastBtn.disabled = true;

  const url = `https://api.open-meteo.com/v1/forecast?${coords}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FChicago&forecast_days=${days}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    const { time, weather_code, temperature_2m_max, temperature_2m_min, precipitation_probability_max } = data.daily;

    statusEl.textContent = `${days}-Day Forecast for ${cityName}`;
    statusEl.className = "fw-bold text-dark";

    time.forEach((dateStr, i) => {
      const dateLabel = new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });

      const condition = weatherDescriptions[weather_code[i]] || "Mixed conditions";
      const rainChance = precipitation_probability_max[i] ?? 0;
      const high = Math.round(temperature_2m_max[i]);
      const low = Math.round(temperature_2m_min[i]);

      // Highlight good vs. risky food-truck weather
      const isGoodWeather = rainChance <= 30 && high >= 55 && high <= 92;
      const badgeClass = isGoodWeather ? "bg-success" : "bg-warning text-dark";
      const badgeText = isGoodWeather ? "Great Truck Day" : `${rainChance}% Rain`;

      // Build row safely with createElement and textContent
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      const infoDiv = document.createElement("div");

      const dateStrong = document.createElement("strong");
      dateStrong.textContent = dateLabel;

      const conditionText = document.createTextNode(` — ${condition}`);

      const tempDiv = document.createElement("div");
      tempDiv.className = "small text-secondary";
      tempDiv.textContent = `High: ${high}°F | Low: ${low}°F`;

      infoDiv.appendChild(dateStrong);
      infoDiv.appendChild(conditionText);
      infoDiv.appendChild(tempDiv);

      const badgeSpan = document.createElement("span");
      badgeSpan.className = `badge ${badgeClass} rounded-pill`;
      badgeSpan.textContent = badgeText;

      li.appendChild(infoDiv);
      li.appendChild(badgeSpan);
      resultsList.appendChild(li);
    });
  } catch (err) {
    statusEl.textContent = "Could not load forecast. Pick 1 to 20 days try again";
    statusEl.className = "fw-bold text-danger";
    console.error(err);
  } finally {
    forecastBtn.disabled = false;
  }
}

forecastBtn.addEventListener("click", fetchForecast);