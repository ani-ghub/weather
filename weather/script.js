document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const weatherInfo = document.getElementById('weather-info');

    // **IMPORTANT: Replace with your actual OpenWeatherMap API key**
    const apiKey = 'YOUR_API_KEY';

    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        } else {
            alert('Please enter a city name.');
        }
    });

    async function getWeather(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('City not found.');
            }
            const data = await response.json();
            displayWeather(data);
        } catch (error) {
            weatherInfo.innerHTML = `<p>${error.message}</p>`;
        }
    }

    function displayWeather(data) {
        const { name, main, weather, wind } = data;
        const temp = main.temp;
        const description = weather[0].description;
        const humidity = main.humidity;
        const windSpeed = wind.speed;

        document.getElementById('city-name').textContent = name;
        document.getElementById('temperature').textContent = `Temperature: ${temp}°C`;
        document.getElementById('description').textContent = `Condition: ${description}`;
        document.getElementById('humidity').textContent = `Humidity: ${humidity}%`;
        document.getElementById('wind-speed').textContent = `Wind Speed: ${windSpeed} m/s`;
    }
});