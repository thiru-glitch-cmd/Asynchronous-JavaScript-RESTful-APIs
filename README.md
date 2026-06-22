# WeatherPulse – Real-Time Weather Dashboard

**WeatherPulse** is a responsive, modern, and visually stunning Weather Dashboard that fetches and displays live global weather conditions. Built with pure HTML5, vanilla CSS3 (featuring responsive glassmorphism gradients), and asynchronous ES6+ JavaScript, it offers a seamless interface that responds dynamically to changes in weather conditions.

---

## Key Features

1. **City Search & Quick Tags:**
   - Query any city globally using the main search bar (supports both clicking "Search" or pressing the "Enter" key).
   - Instant query buttons for popular cities (London, New York, Tokyo, Sydney).

2. **Dual-Mode Weather Engine:**
   - **Demo Mode (Default):** Runs immediately without requiring an API key. Uses a deterministic string-hashing algorithm to ensure mock locations return consistent, realistic weather states (e.g., London always returns rainy/cloudy weather).
   - **Live API Mode:** Connects directly to the **OpenWeatherMap REST API** using asynchronous `fetch()` and `async/await` requests once you save an API Key.

3. **Dynamic Weather Themes & UI Updates:**
   - The entire dashboard background gradient and styling accents transition automatically depending on the active weather condition (`Clear`, `Clouds`, `Rain`, `Snow`, `Thunderstorm`, `Mist`).
   - Dynamic icon rendering maps matching high-fidelity illustrations (using the **Lucide Icons** collection).

4. **Robust Error Handling:**
   - Try-catch boundaries detect and display helpful alerts for invalid city searches, API validation failures, empty inputs, or network connection losses.

5. **Automatic Failover & Offline Support:**
   - If the OpenWeatherMap API returns a rate limit error, goes offline, or has key issues, the application silently fails over to high-fidelity mock weather data to maintain a seamless, crash-free experience.

---

## Tech Stack

- **HTML5:** Semantic architecture.
- **CSS3:** Custom variables, Flexbox/Grid layouts, backdrop-filter blurs (glassmorphism), keyframe micro-animations, and fluid transition themes.
- **JavaScript (ES6+):** Fetch API, `async/await`, dynamic DOM manipulation, `localStorage` caching, and deterministic hash modeling.
- **Icons:** [Lucide Icons CDN](https://unpkg.com/lucide@latest).
- **Fonts:** [Google Fonts (Outfit)](https://fonts.google.com/specimen/Outfit).

---

## Getting Started

### Prerequisites
You only need a modern web browser to run WeatherPulse.

### Running Locally

1. **Clone or download** this project folder to your local machine.
2. Launch a local web server in the directory. For example, using Python:
   ```bash
   python -m http.server 8080 --bind 127.0.0.1
   ```
3. Open your browser and navigate to `http://127.0.0.1:8080`.

## API Integration & Fallback Mode

The application contains a built-in OpenWeatherMap API Key. When a user submits a search query:
1. **Live Query:** WeatherPulse automatically makes a request to the live OpenWeatherMap API.
2. **Silent Fallback:** If the API key exceeds its rate limit, experiences network trouble, or becomes invalid, the application seamlessly and silently switches to the local deterministic mock weather generator. This ensures a consistent, high-fidelity experience without showing error screens to the user.
