require('dotenv').config();

async function getWeather() {
  const apiKey = process.env.API_KEY; // Reemplaza esto
  const city = document.getElementById('cityInput').value;
  const resultDiv = document.getElementById('weatherResult');

  if (!city) {
    resultDiv.innerHTML = 'Please enter a city name.';
    return;
  }

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await res.json();

    if (data.cod !== 200) {
      resultDiv.innerHTML = `Error: ${data.message}`;
      return;
    }

    resultDiv.innerHTML = `
      <h2>${data.name}</h2>
      <p>${data.weather[0].description}</p>
      <p>Temperature: ${data.main.temp}°C</p>
    `;
  } catch (err) {
    resultDiv.innerHTML = 'Error fetching weather data.';
    console.error(err);
  }
}
