const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const resultsList = document.getElementById("results");

async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&forecast_days=${daysBox.value}`;
  console.log(url);

  // 1. Loading state before the fetch
  statusText.textContent = "Loading the forecast...";
  resultsList.textContent = "";

  try {
    const response = await fetch(url);

    // 2. HTTP error check (e.g., 400 error if days is 20 or blank)
    if (!response.ok) {
      throw new Error("Bad request");
    }

    const data = await response.json();
    console.log(data);

    // 3. Render each day using createElement and textContent
    for (let i = 0; i < data.daily.time.length; i++) {
      const date = data.daily.time[i];
      const highTemp = data.daily.temperature_2m_max[i];
      const rainChance = data.daily.precipitation_probability_max[i];

      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = `${date}: high ${highTemp}°F, ${rainChance}% chance of rain`;

      resultsList.appendChild(li);
    }

    // 4. Success state after the loop finishes
    statusText.textContent = `${data.daily.time.length}-day forecast`;
  } catch (error) {
    // 5. Error state catches both !response.ok and offline/network failures
    console.error(error);
    statusText.textContent = "Couldn't get that forecast. Pick 1 to 16 days.";
  }
}

forecastBtn.addEventListener("click", getForecast);