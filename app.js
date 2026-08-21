// Configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Get free key from openweathermap.org
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loadingDiv = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const suggestionsDiv = document.getElementById('suggestions');
const forecastContainer = document.getElementById('forecastContainer');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
cityInput.addEventListener('input', handleCitySuggestions);
document.addEventListener('click', (e) => {
    if (e.target !== cityInput) {
        suggestionsDiv.classList.remove('active');
    }
});

// Main Search Handler
async function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key in app.js');
        return;
    }

    showLoading();
    try {
        const weatherData = await fetchWeatherData(city);
        const forecastData = await fetchForecastData(weatherData.coord.lat, weatherData.coord.lon);
        displayWeather(weatherData, forecastData);
        cityInput.value = '';
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// Fetch Weather Data
async function fetchWeatherData(city) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            }
            throw new Error('Failed to fetch weather data');
        }
        
        return await response.json();
    } catch (error) {
        throw error;
    }
}

// Fetch Forecast Data
async function fetchForecastData(lat, lon) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch forecast data');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Forecast fetch error:', error);
        return null;
    }
}

// Fetch City Suggestions
async function handleCitySuggestions(e) {
    const input = e.target.value.trim();
    
    if (input.length < 2) {
        suggestionsDiv.classList.remove('active');
        return;
    }

    if (API_KEY === 'YOUR_API_KEY_HERE') return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/find?q=${encodeURIComponent(input)}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) throw new Error('Failed to fetch suggestions');
        
        const data = await response.json();
        displaySuggestions(data.list);
    } catch (error) {
        console.error('Suggestions error:', error);
    }
}

// Display City Suggestions
function displaySuggestions(cities) {
    if (cities.length === 0) {
        suggestionsDiv.classList.remove('active');
        return;
    }

    const uniqueCities = [];
    const seenCities = new Set();

    cities.forEach(city => {
        const key = `${city.name}-${city.sys.country}`;
        if (!seenCities.has(key)) {
            seenCities.add(key);
            uniqueCities.push(city);
        }
    });

    suggestionsDiv.innerHTML = uniqueCities.slice(0, 5)
        .map(city => `
            <div class="suggestion-item" onclick="selectCity('${city.name}', '${city.sys.country}')">
                <i class="fas fa-map-marker-alt" style="margin-right: 8px; color: #6366f1;"></i>
                ${city.name}, ${city.sys.country}
            </div>
        `).join('');
    
    suggestionsDiv.classList.add('active');
}

// Select City from Suggestions
function selectCity(cityName, country) {
    cityInput.value = `${cityName}, ${country}`;
    suggestionsDiv.classList.remove('active');
    handleSearch();
}

// Display Weather Data
function displayWeather(weather, forecast) {
    // Location and Date/Time
    document.getElementById('cityName').textContent = `${weather.name}, ${weather.sys.country}`;
    document.getElementById('dateTime').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Main Weather
    const tempRounded = Math.round(weather.main.temp);
    document.getElementById('temperature').textContent = `${tempRounded}°C`;
    document.getElementById('weatherDescription').textContent = weather.weather[0].main;
    
    const iconCode = weather.weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    document.getElementById('weatherIcon').alt = weather.weather[0].description;

    // Details
    document.getElementById('humidity').textContent = `${weather.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${(weather.wind.speed * 3.6).toFixed(1)} km/h`; // Convert m/s to km/h
    document.getElementById('pressure').textContent = `${weather.main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(weather.visibility / 1000).toFixed(1)} km`;
    document.getElementById('feelsLike').textContent = `${Math.round(weather.main.feels_like)}°C`;
    document.getElementById('uvIndex').textContent = weather.clouds.all + '%'; // Using cloud coverage as proxy

    // Sunrise and Sunset
    const sunrise = new Date(weather.sys.sunrise * 1000);
    const sunset = new Date(weather.sys.sunset * 1000);
    document.getElementById('sunrise').textContent = sunrise.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('sunset').textContent = sunset.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // Rain and Dew Point
    const rain = weather.rain ? weather.rain['1h'] : 0;
    document.getElementById('rain').textContent = rain > 0 ? `${rain} mm` : 'No rain';
    const dewPoint = calculateDewPoint(weather.main.temp, weather.main.humidity);
    document.getElementById('dewPoint').textContent = `${dewPoint.toFixed(1)}°C`;

    // Forecast
    if (forecast) {
        displayForecast(forecast);
    }

    // Show weather container
    hideError();
    weatherContainer.classList.remove('hidden');
}

// Display 5-Day Forecast
function displayForecast(forecast) {
    // Get one forecast per day (taking 12:00 UTC time)
    const forecastsByDay = {};
    
    forecast.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toLocaleDateString('en-US');
        
        if (!forecastsByDay[dayKey] || date.getHours() === 12) {
            forecastsByDay[dayKey] = item;
        }
    });

    forecastContainer.innerHTML = Object.values(forecastsByDay)
        .slice(0, 5)
        .map(day => {
            const date = new Date(day.dt * 1000);
            const iconCode = day.weather[0].icon;
            
            return `
                <div class="forecast-item">
                    <div class="date">${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                    <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="${day.weather[0].description}" class="icon">
                    <div class="description">${day.weather[0].main}</div>
                    <div class="forecast-temps">
                        <span class="high">${Math.round(day.main.temp_max)}°</span>
                        <span class="low">${Math.round(day.main.temp_min)}°</span>
                    </div>
                </div>
            `;
        })
        .join('');
}

// Calculate Dew Point (Magnus formula)
function calculateDewPoint(temp, humidity) {
    const a = 17.27;
    const b = 237.7; // in Celsius
    
    const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100);
    const dp = (b * alpha) / (a - alpha);
    
    return dp;
}

// UI Helpers
function showLoading() {
    loadingDiv.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
    hideError();
}

function hideLoading() {
    loadingDiv.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = `❌ ${message}`;
    errorMessage.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}

// Initialize - Show welcome message
window.addEventListener('load', () => {
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('⚠️ API Key not configured. Please add your OpenWeatherMap API key to continue.');
    }
});