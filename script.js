const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const errorDiv = document.getElementById("error");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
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

async function getWeather(city) {

    weatherCard.innerHTML = "<h3>Loading...</h3>";
    errorDiv.textContent = "";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

        errorDiv.textContent = error.message;

    }
}

function displayWeather(data) {

    const city = data.name;
    const country = data.sys.country;
    const temp = data.main.temp;
    const feelsLike = data.main.feels_like;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    weatherCard.innerHTML = `
        <h2>${city}, ${country}</h2>

        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">

        <p><strong>${description.toUpperCase()}</strong></p>

        <p>🌡 Temperature: ${temp} °C</p>

        <p>🤗 Feels Like: ${feelsLike} °C</p>

        <p>💧 Humidity: ${humidity}%</p>

        <p>🌬 Wind Speed: ${wind} m/s</p>
    `;
}
