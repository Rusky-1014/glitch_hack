import axios from 'axios';

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || 'demo_key';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock weather data for demo purposes when API key is not available
const mockWeatherData = {
  current: {
    temp: 28,
    feels_like: 30,
    humidity: 75,
    pressure: 1010,
    wind_speed: 65,
    wind_deg: 180,
    weather: [
      {
        main: 'Rain',
        description: 'heavy intensity rain',
        icon: '10d',
      },
    ],
  },
  forecast: [
    { time: 'Now', temp: 28, wind_speed: 65, rain: 'Heavy', risk: 'high', hazard: 'Heavy Rain' },
    { time: '+3h', temp: 27, wind_speed: 70, rain: 'Heavy', risk: 'high', hazard: 'Strong Winds' },
    { time: '+6h', temp: 26, wind_speed: 55, rain: 'Moderate', risk: 'medium', hazard: 'Rainfall' },
    { time: '+12h', temp: 25, wind_speed: 40, rain: 'Light', risk: 'medium', hazard: 'Clouds' },
    { time: '+24h', temp: 27, wind_speed: 20, rain: 'None', risk: 'low', hazard: 'Clear' },
  ],
};

export async function getCurrentWeather(city) {
  try {
    if (OPENWEATHER_API_KEY === 'demo_key') {
      return mockWeatherData.current;
    }

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    return {
      temp: response.data.main.temp,
      feels_like: response.data.main.feels_like,
      humidity: response.data.main.humidity,
      pressure: response.data.main.pressure,
      wind_speed: response.data.wind.speed * 3.6, // Convert m/s to km/h
      wind_deg: response.data.wind.deg,
      weather: response.data.weather,
    };
  } catch (error) {
    console.error('Error fetching current weather:', error.message);
    return mockWeatherData.current;
  }
}

export async function getForecast(city) {
  try {
    if (OPENWEATHER_API_KEY === 'demo_key') {
      return mockWeatherData.forecast;
    }

    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
        cnt: 8, // 24 hours (3-hour intervals)
      },
    });

    const forecast = response.data.list.map((item, index) => {
      const windSpeed = item.wind.speed * 3.6; // Convert to km/h
      const rain = item.rain ? item.rain['3h'] || 0 : 0;

      let riskLevel = 'low';
      let hazard = 'Clear';

      if (windSpeed > 60 || rain > 50) {
        riskLevel = 'high';
        hazard = windSpeed > 60 ? 'Strong Winds' : 'Heavy Rain';
      } else if (windSpeed > 40 || rain > 20) {
        riskLevel = 'medium';
        hazard = 'Moderate Weather';
      }

      return {
        time: index === 0 ? 'Now' : `+${index * 3}h`,
        temp: item.main.temp,
        wind_speed: windSpeed,
        rain: rain > 50 ? 'Heavy' : rain > 20 ? 'Moderate' : rain > 0 ? 'Light' : 'None',
        risk: riskLevel,
        hazard,
      };
    });

    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error.message);
    return mockWeatherData.forecast;
  }
}

export async function getRiskAnalysis(city, profile) {
  try {
    const current = await getCurrentWeather(city);
    const forecast = await getForecast(city);

    // Calculate risk level based on weather and user profile
    let riskScore = 0;

    // Wind speed risk
    if (current.wind_speed > 80) riskScore += 40;
    else if (current.wind_speed > 60) riskScore += 30;
    else if (current.wind_speed > 40) riskScore += 20;

    // Rain risk (check if weather contains rain)
    const hasHeavyRain = current.weather.some(
      w => w.main === 'Rain' && w.description.includes('heavy')
    );
    if (hasHeavyRain) riskScore += 30;

    // User profile adjustments
    if (profile?.low_lying_area) riskScore += 15;
    if (profile?.elderly_at_home || profile?.children_at_home) riskScore += 10;

    // Determine risk level
    let riskLevel = 'low';
    if (riskScore >= 60) riskLevel = 'high';
    else if (riskScore >= 30) riskLevel = 'medium';

    // Generate explanations
    const explanations = [];
    if (current.wind_speed > 60) {
      explanations.push({
        severity: 'high',
        text: `Wind speed has reached ${Math.round(current.wind_speed)} km/h, which poses danger to coastal areas and can cause property damage.`,
      });
    }

    if (hasHeavyRain) {
      explanations.push({
        severity: 'high',
        text: 'Heavy rainfall forecast over the next 6 hours with significant precipitation levels.',
      });
    }

    if (profile?.low_lying_area) {
      explanations.push({
        severity: 'medium',
        text: 'Your profile indicates low-lying area, which increases flood risk significantly.',
      });
    }

    if (current.humidity > 80) {
      explanations.push({
        severity: 'medium',
        text: `High humidity levels (${current.humidity}%) indicate heavy moisture in the atmosphere.`,
      });
    }

    // Generate action items
    const actions = [];
    if (riskLevel === 'high') {
      actions.push('Move to higher ground immediately');
      actions.push('Secure all outdoor items and loose objects');
      actions.push('Stock emergency supplies (water, food, batteries)');
      actions.push('Avoid all non-essential travel');
      if (profile?.has_vehicle) {
        actions.push('Move vehicles to safer, elevated location');
      }
    } else if (riskLevel === 'medium') {
      actions.push('Monitor water levels and weather updates');
      actions.push('Keep emergency contacts ready');
      actions.push('Avoid driving through flooded areas');
      actions.push('Charge all electronic devices');
    } else {
      actions.push('Continue monitoring weather updates');
      actions.push('Review emergency preparedness plan');
    }

    return {
      riskLevel,
      riskScore,
      currentWeather: current,
      forecast,
      explanations,
      actions,
    };
  } catch (error) {
    console.error('Error in risk analysis:', error.message);
    throw error;
  }
}

export async function getWeatherByCoordinates(lat, lon) {
  try {
    if (OPENWEATHER_API_KEY === 'demo_key') {
      return mockWeatherData.current;
    }

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    return {
      temp: response.data.main.temp,
      wind_speed: response.data.wind.speed * 3.6,
      humidity: response.data.main.humidity,
      weather: response.data.weather,
    };
  } catch (error) {
    console.error('Error fetching weather by coordinates:', error.message);
    return mockWeatherData.current;
  }
}
