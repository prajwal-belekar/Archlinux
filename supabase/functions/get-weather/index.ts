interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  pressure: number;
  visibility: number;
  description: string;
  icon: string;
  city_name: string;
  country: string;
  sunrise: number;
  sunset: number;
}

interface LocationInfo {
  name: string;
  country: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

async function getReverseGeocodingData(lat: number, lon: number, apiKey: string): Promise<LocationInfo | null> {
  const geoUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;
  const geoResponse = await fetch(geoUrl);
  
  if (!geoResponse.ok) return null;
  
  const geoData = await geoResponse.json();
  return geoData?.length > 0 ? { name: geoData[0].name, country: geoData[0].country } : null;
}

async function fetchWeatherData(url: string): Promise<any> {
  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch weather data');
  }
  return response.json();
}

function buildWeatherUrl(params: { city?: string; lat?: number; lon?: number }, apiKey: string): string {
  if (params.lat && params.lon) {
    return `https://api.openweathermap.org/data/2.5/weather?lat=${params.lat}&lon=${params.lon}&appid=${apiKey}&units=metric`;
  }
  if (params.city) {
    return `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(params.city)}&appid=${apiKey}&units=metric`;
  }
  throw new Error('Either city name or coordinates (lat, lon) are required');
}

function transformWeatherData(data: any, locationName?: string, countryCode?: string): WeatherData {
  return {
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    pressure: data.main.pressure,
    visibility: data.visibility,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    city_name: locationName || data.name,
    country: countryCode || data.sys.country,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
  };
}

// Exported handler for Node.js/Express
export async function getWeatherHandler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.set(CORS_HEADERS);
    return res.status(204).send();
  }

  try {
    const { city, lat, lon } = req.body || {};
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'OpenWeather API key not configured' });
    }

    let locationInfo: LocationInfo | null = null;
    if (lat && lon && (!city || city === 'Location')) {
      locationInfo = await getReverseGeocodingData(lat, lon, apiKey);
    }

    const weatherUrl = buildWeatherUrl({ city, lat, lon }, apiKey);
    const weatherData = await fetchWeatherData(weatherUrl);

    const transformedData = transformWeatherData(
      weatherData,
      locationInfo?.name,
      locationInfo?.country
    );

    res.set({ ...CORS_HEADERS, 'Content-Type': 'application/json' });
    return res.status(200).json(transformedData);
  } catch (error) {
    console.error('Error in get-weather function:', error);
    res.set({ ...CORS_HEADERS, 'Content-Type': 'application/json' });
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'An unknown error occurred'
    });
  }
}
