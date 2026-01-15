// Weather API Integration (Using WeatherAPI.com)
const WEATHER_API_KEY = '96b904444bd445a8ab7180453261401'; // Get free key from weatherapi.com
const WEATHER_API_URL = 'https://api.weatherapi.com/v1/current.json';

// Default location
const DEFAULT_CITY = 'Kuala Lumpur';

// Weather condition to background mapping
const weatherBackgrounds = {
    'Sunny': 'sunny',
    'Clear': 'sunny',
    'Partly cloudy': 'cloudy',
    'Cloudy': 'cloudy',
    'Overcast': 'cloudy',
    'Mist': 'haze',
    'Fog': 'haze',
    'Haze': 'haze',
    'Smoke': 'haze',
    'Dust': 'haze',
    'Sand': 'haze',
    'Ash': 'haze',
    'Squalls': 'rainy',
    'Tornado': 'rainy',
    'Rain': 'rainy',
    'Drizzle': 'rainy',
    'Snow': 'rainy',
    'Thunderstorms': 'rainy'
};

// Weather condition to icon mapping
const weatherIcons = {
    'Sunny': 'fa-sun',
    'Clear': 'fa-sun',
    'Partly cloudy': 'fa-cloud-sun',
    'Cloudy': 'fa-cloud',
    'Overcast': 'fa-cloud',
    'Rain': 'fa-cloud-rain',
    'Drizzle': 'fa-cloud-rain',
    'Thunderstorms': 'fa-bolt',
    'Snow': 'fa-snowflake',
    'Mist': 'fa-smog',
    'Fog': 'fa-smog',
    'Haze': 'fa-smog',
    'Dust': 'fa-wind'
};

async function loadWeatherData(city = DEFAULT_CITY) {
    try {
        // For demo purposes without API key
        if (!WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
            displayDemoWeatherData(city);
            return;
        }
        
        const response = await fetch(`${WEATHER_API_URL}?key=${WEATHER_API_KEY}&q=${city}&aqi=yes`);
        
        if (!response.ok) {
            throw new Error(`Weather API error: ${response.status}`);
        }
        
        const data = await response.json();
        updateWeatherUI(data);
        updateBackgroundByWeather(data.current.condition.text);
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        displayDemoWeatherData(city);
    }
}

function displayDemoWeatherData(city) {
    // Demo data for when API key is not available
    const demoData = {
        location: {
            name: city,
            country: 'Malaysia'
        },
        current: {
            temp_c: Math.floor(Math.random() * 10) + 25, // 25-35°C
            condition: {
                text: ['Sunny', 'Cloudy', 'Rain', 'Haze'][Math.floor(Math.random() * 4)],
                icon: '//cdn.weatherapi.com/weather/64x64/day/113.png'
            },
            wind_kph: Math.floor(Math.random() * 20) + 5,
            humidity: Math.floor(Math.random() * 30) + 60,
            feelslike_c: Math.floor(Math.random() * 10) + 28,
            air_quality: {
                pm2_5: Math.floor(Math.random() * 100) + 30,
                pm10: Math.floor(Math.random() * 100) + 40,
                'us-epa-index': Math.floor(Math.random() * 5) + 1
            }
        }
    };
    
    updateWeatherUI(demoData);
    updateBackgroundByWeather(demoData.current.condition.text);
}

function updateWeatherUI(data) {
    // Update location
    const locationElement = document.getElementById('current-location');
    if (locationElement) {
        locationElement.textContent = `${data.location.name}, ${data.location.country}`;
    }
    
    // Update temperature
    const tempElement = document.getElementById('current-temp');
    if (tempElement) {
        tempElement.textContent = data.current.temp_c;
    }
    
    // Update condition
    const conditionElement = document.getElementById('current-condition');
    if (conditionElement) {
        const conditionText = data.current.condition.text;
        const iconClass = weatherIcons[conditionText] || 'fa-cloud';
        
        conditionElement.innerHTML = `
            <i class="fas ${iconClass}"></i>
            <span>${conditionText}</span>
        `;
    }
    
    // Update haze/air quality
    const hazeElement = document.getElementById('haze-index');
    if (hazeElement) {
        const pm25 = data.current.air_quality?.pm2_5 || 50;
        let airQuality = 'Good';
        let colorClass = 'good';
        
        if (pm25 > 100) {
            airQuality = 'Unhealthy';
            colorClass = 'unhealthy';
        } else if (pm25 > 50) {
            airQuality = 'Moderate';
            colorClass = 'moderate';
        }
        
        hazeElement.innerHTML = `Air Quality: <span class="${colorClass}">${airQuality} (PM2.5: ${pm25})</span>`;
    }
    
    // Update current weather in dashboard
    const currentWeatherElement = document.getElementById('current-weather');
    if (currentWeatherElement) {
        currentWeatherElement.innerHTML = `
            <div class="weather-detail">
                <div class="detail-item">
                    <i class="fas fa-temperature-high"></i>
                    <span>Temperature: ${data.current.temp_c}°C</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-tint"></i>
                    <span>Humidity: ${data.current.humidity}%</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-wind"></i>
                    <span>Wind: ${data.current.wind_kph} km/h</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-feather-alt"></i>
                    <span>Feels Like: ${data.current.feelslike_c}°C</span>
                </div>
            </div>
        `;
    }
    
    // Update sidebar weather
    const sidebarWeatherElement = document.getElementById('sidebar-weather');
    if (sidebarWeatherElement) {
        sidebarWeatherElement.innerHTML = `
            <div style="text-align: center; margin-top: 10px;">
                <i class="fas ${weatherIcons[data.current.condition.text] || 'fa-cloud'}" style="font-size: 2rem;"></i>
                <div style="font-size: 1.5rem; font-weight: bold;">${data.current.temp_c}°C</div>
                <div>${data.current.condition.text}</div>
            </div>
        `;
    }
}

function updateBackgroundByWeather(conditionText) {
    // Remove all weather background classes
    document.body.classList.remove(
        'weather-bg-sunny',
        'weather-bg-rainy',
        'weather-bg-cloudy',
        'weather-bg-haze'
    );
    
    // Add appropriate background class
    const bgClass = weatherBackgrounds[conditionText] || 'sunny';
    document.body.classList.add(`weather-bg-${bgClass}`);
}

// Function to get weather alerts based on conditions
function getWeatherAlerts(weatherData) {
    const alerts = [];
    const condition = weatherData.current.condition.text.toLowerCase();
    
    if (condition.includes('thunderstorm') || condition.includes('tornado')) {
        alerts.push({
            level: 'high',
            message: 'Severe weather warning! Take precautions immediately.',
            icon: 'fa-exclamation-triangle'
        });
    }
    
    if (weatherData.current.air_quality?.pm2_5 > 100) {
        alerts.push({
            level: 'high',
            message: 'Poor air quality alert. Limit outdoor activities.',
            icon: 'fa-smog'
        });
    }
    
    if (weatherData.current.temp_c > 35) {
        alerts.push({
            level: 'medium',
            message: 'High temperature warning. Stay hydrated.',
            icon: 'fa-temperature-high'
        });
    }
    
    if (condition.includes('rain') || condition.includes('drizzle')) {
        alerts.push({
            level: 'low',
            message: 'Rain expected. Carry an umbrella.',
            icon: 'fa-cloud-rain'
        });
    }
    
    return alerts;
}

// Initialize weather on page load
document.addEventListener('DOMContentLoaded', function() {
    if (typeof loadWeatherData === 'function') {
        loadWeatherData(DEFAULT_CITY);
    }
});

// Export functions for use in other files
window.loadWeatherData = loadWeatherData;
window.getWeatherAlerts = getWeatherAlerts;