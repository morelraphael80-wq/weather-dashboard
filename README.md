# ☀️ Weather Dashboard

A modern, responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API.

## ✨ Features

- 🌍 **Real-time Weather Data** - Get current weather conditions for any city worldwide
- 🔍 **City Autocomplete** - Search suggestions as you type
- 📅 **5-Day Forecast** - View weather predictions for the next 5 days
- 📊 **Detailed Weather Information**:
  - Temperature (current and "feels like")
  - Humidity levels
  - Wind speed
  - Atmospheric pressure
  - Visibility
  - Cloud coverage
  - Sunrise and sunset times
  - Precipitation data
  - Dew point calculation

- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast Performance** - Optimized loading and caching
- 🚀 **User-Friendly** - Intuitive interface with clear visual hierarchy

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/morelraphael80-wq/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Get an API Key**
   - Visit [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key from your account dashboard

3. **Configure API Key**
   - Open `app.js`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Run the Application**
   - Open `index.html` in your web browser
   - Or use a local server:
   ```bash
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

## 📖 Usage

1. **Search for a City**
   - Type a city name in the search box
   - Select from autocomplete suggestions or press Enter
   - Weather data loads automatically

2. **View Weather Details**
   - Current temperature and conditions
   - Detailed metrics (humidity, wind, pressure, etc.)
   - Sunrise and sunset times
   - 5-day forecast

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with gradient backgrounds and animations
- **JavaScript (ES6+)** - Functionality and API integration
- **OpenWeatherMap API** - Weather data source
- **Font Awesome** - Icons

## 📁 Project Structure

```
weather-dashboard/
├── index.html       # Main HTML file
├── styles.css       # Styling and animations
├── app.js           # JavaScript logic and API calls
└── README.md        # This file
```

## 🌐 API Integration

The dashboard uses two OpenWeatherMap API endpoints:

1. **Current Weather** - `weather` endpoint
   - Gets real-time weather data for a city
   - Includes temperature, conditions, wind, pressure, etc.

2. **5-Day Forecast** - `forecast` endpoint
   - Provides 5-day weather predictions
   - Uses coordinates from the current weather response

### API Response Handling
- Error handling for invalid cities
- Graceful fallback for missing forecast data
- Rate limiting awareness (free tier: 60 calls/min)

## 🎯 Features Breakdown

### Current Weather Display
- Large temperature display with weather icon
- Descriptive weather condition
- 6-card detail layout with icons
- "Feels like" temperature calculation
- Cloud coverage percentage

### Forecast Section
- 5-day weather preview
- High/low temperatures per day
- Weather condition icons
- Hover effects for interactivity

### Additional Information
- Sunrise and sunset times
- Precipitation data
- Dew point calculation using Magnus formula

## 🎨 Styling Features

- **Gradient Background** - Dynamic purple/pink gradient
- **Glass-morphism Cards** - Semi-transparent cards with backdrop blur effect
- **Smooth Animations** - Fade-in, slide-up effects
- **Responsive Grid** - Adapts to all screen sizes
- **Hover Effects** - Interactive elements with visual feedback
- **Dark Mode Friendly** - White text on dark backgrounds

## 📱 Responsive Breakpoints

- **Desktop** - Full layout with all features
- **Tablet** - Adjusted grid layout (768px breakpoint)
- **Mobile** - Single column layout with optimized spacing (480px breakpoint)

## 🐛 Troubleshooting

### "City not found" Error
- Check spelling of the city name
- Try using country code (e.g., "Paris, FR")
- Some smaller cities might not be in the database

### API Key Issues
- Verify API key is correctly copied from OpenWeatherMap
- Ensure free tier account hasn't hit rate limits
- Check internet connection

### Weather Data Not Loading
- Clear browser cache
- Check browser console for errors (F12)
- Verify API key is active in OpenWeatherMap dashboard

## 🚀 Future Enhancements

- [ ] Local storage for favorite cities
- [ ] Temperature unit toggle (Celsius/Fahrenheit)
- [ ] More detailed hourly forecast
- [ ] Air quality index (AQI)
- [ ] Weather alerts and notifications
- [ ] Dark/Light theme toggle
- [ ] Multiple location comparison
- [ ] Weather maps integration
- [ ] PWA support (offline capability)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the troubleshooting section
- Review OpenWeatherMap API documentation

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) - Weather data provider
- [Font Awesome](https://fontawesome.com/) - Icon library
- Community feedback and contributions

---

**Made with ❤️ by Morel Raphael**

**Live Demo**: [Check it out here!](https://morelraphael80-wq.github.io/weather-dashboard)

⭐ If you find this project useful, please consider giving it a star!
