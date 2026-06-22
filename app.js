/**
 * WeatherPulse - Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const searchInput = document.getElementById('search-input');
  const btnSearch = document.getElementById('btn-search');
  const quickTags = document.querySelectorAll('.quick-tag');
  
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  const loader = document.getElementById('loader');
  const weatherContent = document.getElementById('weather-content');
  const welcomeContent = document.getElementById('welcome-content');

  // Weather Display Elements
  const cityNameEl = document.getElementById('city-name');
  const countryCodeEl = document.getElementById('country-code');
  const currentDateEl = document.getElementById('current-date');
  const mainTempEl = document.getElementById('main-temp');
  const weatherDescEl = document.getElementById('weather-desc');
  const tempMaxEl = document.getElementById('temp-max');
  const tempMinEl = document.getElementById('temp-min');
  const weatherIconWrapper = document.getElementById('weather-icon-wrapper');

  // Stats Details
  const feelsLikeEl = document.getElementById('stat-feels-like');
  const humidityEl = document.getElementById('stat-humidity');
  const windEl = document.getElementById('stat-wind');
  const pressureEl = document.getElementById('stat-pressure');
  const visibilityEl = document.getElementById('stat-visibility');
  const cloudsEl = document.getElementById('stat-clouds');

  // --- Configuration ---
  const apiKey = '69e83df327f534b9256b59dbb2e1aea0'; // Built-in API Key

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- Event Listeners ---
  btnSearch.addEventListener('click', performSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  });

  quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      searchInput.value = tag.getAttribute('data-city');
      performSearch();
    });
  });

  // --- Core Functions ---

  function showToast(message, isError = true) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    // Style adjustments based on error/success
    if (isError) {
      toast.style.background = 'rgba(248, 113, 113, 0.15)';
      toast.style.borderColor = 'rgba(248, 113, 113, 0.3)';
      toast.style.color = '#fca5a5';
      toast.querySelector('.toast-icon').setAttribute('data-lucide', 'alert-circle');
    } else {
      toast.style.background = 'rgba(74, 222, 128, 0.15)';
      toast.style.borderColor = 'rgba(74, 222, 128, 0.3)';
      toast.style.color = '#86efac';
      toast.querySelector('.toast-icon').setAttribute('data-lucide', 'check-circle-2');
    }
    
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Auto dismiss
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 4000);
  }

  async function performSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      showToast('Please enter a city name to search.');
      return;
    }

    // Hide previous states and show loader
    welcomeContent.classList.add('hidden');
    weatherContent.classList.add('hidden');
    loader.classList.remove('hidden');

    try {
      let weatherData;
      try {
        weatherData = await fetchLiveWeather(query);
      } catch (liveError) {
        console.warn('Live API failed, falling back to mock data:', liveError);
        weatherData = await fetchMockWeather(query);
      }

      displayWeatherData(weatherData);
    } catch (error) {
      console.error(error);
      showToast(error.message || 'An error occurred while fetching weather data.');
      // Revert states
      loader.classList.add('hidden');
      if (cityNameEl.textContent && !weatherContent.classList.contains('hidden')) {
        weatherContent.classList.remove('hidden');
      } else {
        welcomeContent.classList.remove('hidden');
      }
    }
  }

  async function fetchLiveWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`City "${city}" not found. Please verify spelling.`);
        } else if (response.status === 401) {
          throw new Error('Invalid API Key. Please verify settings.');
        } else {
          throw new Error('API Request failed. Please try again later.');
        }
      }
      return await response.json();
    } catch (err) {
      if (err.message.includes('Failed to fetch')) {
        throw new Error('Network failure. Please check your internet connection.');
      }
      throw err;
    }
  }

  // Deterministic high-fidelity mock weather data generator
  async function fetchMockWeather(city) {
    // Artificial slight delay for realistic user experience
    await new Promise(resolve => setTimeout(resolve, 800));

    const cleanCity = city.trim().toLowerCase();
    
    // Hash function to make city results deterministic
    let hash = 0;
    for (let i = 0; i < cleanCity.length; i++) {
      hash = cleanCity.charCodeAt(i) + ((hash << 5) - hash);
    }
    hash = Math.abs(hash);

    // Weather condition mapped deterministically based on hash
    const conditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm', 'Mist'];
    const condition = conditions[hash % conditions.length];

    // Pick typical countries
    const countries = ['US', 'GB', 'JP', 'FR', 'DE', 'AU', 'IN', 'CA', 'BR', 'ZA'];
    const country = countries[hash % countries.length];

    // Select temperature based on climate patterns of condition
    let temp = 15;
    let humidity = 60;
    let wind = 10;
    let clouds = 20;
    let pressure = 1013;
    let visibility = 10; // km

    switch (condition) {
      case 'Clear':
        temp = 20 + (hash % 18); // 20 - 37 °C
        humidity = 30 + (hash % 25); // 30% - 54%
        wind = 5 + (hash % 12);
        clouds = hash % 10;
        visibility = 10;
        break;
      case 'Clouds':
        temp = 12 + (hash % 12); // 12 - 23 °C
        humidity = 55 + (hash % 20); // 55% - 74%
        wind = 8 + (hash % 15);
        clouds = 50 + (hash % 45);
        visibility = 8 + (hash % 3);
        break;
      case 'Rain':
        temp = 8 + (hash % 10); // 8 - 17 °C
        humidity = 80 + (hash % 18); // 80% - 97%
        wind = 12 + (hash % 20);
        clouds = 80 + (hash % 20);
        visibility = 4 + (hash % 4);
        break;
      case 'Snow':
        temp = -8 + (hash % 8); // -8 - -1 °C
        humidity = 70 + (hash % 25);
        wind = 10 + (hash % 15);
        clouds = 70 + (hash % 30);
        visibility = 2 + (hash % 5);
        break;
      case 'Thunderstorm':
        temp = 15 + (hash % 12);
        humidity = 75 + (hash % 20);
        wind = 25 + (hash % 25);
        clouds = 90 + (hash % 10);
        visibility = 3 + (hash % 4);
        break;
      case 'Mist':
        temp = 5 + (hash % 12);
        humidity = 90 + (hash % 10);
        wind = 2 + (hash % 8);
        clouds = 30 + (hash % 40);
        visibility = 1 + (hash % 3);
        break;
    }

    const tempMin = Math.round(temp - 3 - (hash % 3));
    const tempMax = Math.round(temp + 3 + (hash % 4));
    const feelsLike = Math.round(temp + (humidity > 70 ? 1.5 : -1));

    // Capitalize city name appropriately
    const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);

    // Format like OpenWeatherMap schema
    return {
      name: formattedCity,
      sys: { country: country },
      main: {
        temp: Math.round(temp),
        feels_like: feelsLike,
        temp_min: tempMin,
        temp_max: tempMax,
        humidity: humidity,
        pressure: pressure
      },
      wind: { speed: (wind / 3.6).toFixed(1) }, // convert km/h to m/s for standard schema
      clouds: { all: clouds },
      visibility: visibility * 1000, // convert km to meters
      weather: [{
        main: condition,
        description: getConditionDescription(condition, hash),
        icon: getMockIconCode(condition)
      }]
    };
  }

  function getConditionDescription(condition, hash) {
    const descriptions = {
      'Clear': ['clear sky', 'sunny skies'],
      'Clouds': ['broken clouds', 'scattered clouds', 'overcast clouds'],
      'Rain': ['moderate rain', 'light rain', 'heavy intensity rain'],
      'Snow': ['light snow', 'heavy snow', 'snow showers'],
      'Thunderstorm': ['thunderstorm with rain', 'severe thunderstorm'],
      'Mist': ['misty fog', 'haze', 'foggy conditions']
    };
    const list = descriptions[condition];
    return list[hash % list.length];
  }

  function getMockIconCode(condition) {
    const codes = {
      'Clear': '01d',
      'Clouds': '03d',
      'Rain': '09d',
      'Snow': '13d',
      'Thunderstorm': '11d',
      'Mist': '50d'
    };
    return codes[condition] || '01d';
  }

  function displayWeatherData(data) {
    // 1. Core Header details
    cityNameEl.textContent = data.name;
    countryCodeEl.textContent = data.sys.country;
    currentDateEl.textContent = formatCurrentDate();

    // 2. Temperatures
    mainTempEl.textContent = Math.round(data.main.temp);
    tempMaxEl.textContent = `${Math.round(data.main.temp_max)}°C`;
    tempMinEl.textContent = `${Math.round(data.main.temp_min)}°C`;

    // 3. Main Weather Description
    const weatherObj = data.weather[0];
    weatherDescEl.textContent = weatherObj.description;

    // 4. Detail Metrics
    feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidityEl.textContent = `${data.main.humidity}%`;
    
    // Wind Speed Conversion (Owm API returns in m/s, convert to km/h)
    const windKmh = Math.round(data.wind.speed * 3.6);
    windEl.textContent = `${windKmh} km/h`;
    
    pressureEl.textContent = `${data.main.pressure} hPa`;
    
    // Visibility Conversion (meters to km)
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    visibilityEl.textContent = `${visibilityKm} km`;
    
    cloudsEl.textContent = `${data.clouds.all}%`;

    // 5. Dynamic Themes and Icons
    updateWeatherThemeAndIcon(weatherObj.main, weatherObj.icon);

    // Swap states
    loader.classList.add('hidden');
    weatherContent.classList.remove('hidden');
  }

  function formatCurrentDate() {
    const options = { 
      weekday: 'long', 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: true 
    };
    return new Date().toLocaleTimeString('en-US', options);
  }

  function updateWeatherThemeAndIcon(conditionMain, iconCode) {
    // Reset body theme classes
    document.body.className = '';
    
    let lucideIconName = 'sun';
    let themeClass = 'theme-clear';

    // Map weather states to CSS themes and Lucide icons
    const condition = conditionMain.toLowerCase();
    
    if (condition.includes('clear')) {
      themeClass = 'theme-clear';
      lucideIconName = 'sun';
    } else if (condition.includes('cloud')) {
      themeClass = 'theme-clouds';
      lucideIconName = 'cloud';
    } else if (condition.includes('rain') || condition.includes('drizzle')) {
      themeClass = 'theme-rain';
      lucideIconName = 'cloud-rain';
    } else if (condition.includes('snow')) {
      themeClass = 'theme-snow';
      lucideIconName = 'snowflake';
    } else if (condition.includes('thunder')) {
      themeClass = 'theme-thunderstorm';
      lucideIconName = 'cloud-lightning';
    } else if (
      condition.includes('mist') || 
      condition.includes('fog') || 
      condition.includes('haze') ||
      condition.includes('smoke') ||
      condition.includes('dust') ||
      condition.includes('ash')
    ) {
      themeClass = 'theme-mist';
      lucideIconName = 'cloud-fog';
    } else {
      themeClass = 'theme-default';
      lucideIconName = 'cloud-sun';
    }

    // Add selected theme class
    document.body.classList.add(themeClass);

    // Update icon illustration dynamically
    let animationClass = 'weather-illustration';
    if (lucideIconName === 'sun') animationClass += ' sunny';

    weatherIconWrapper.innerHTML = `<i data-lucide="${lucideIconName}" class="${animationClass}"></i>`;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
});
