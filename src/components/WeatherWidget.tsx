import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, RefreshCw } from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Mock weather data for demonstration (in a real app, you'd use a weather API)
  const mockWeatherData: WeatherData[] = [
    {
      location: "New York, NY",
      temperature: 22,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 12,
      icon: "partly-cloudy"
    },
    {
      location: "London, UK",
      temperature: 18,
      condition: "Rainy",
      humidity: 80,
      windSpeed: 8,
      icon: "rainy"
    },
    {
      location: "Tokyo, Japan",
      temperature: 28,
      condition: "Sunny",
      humidity: 55,
      windSpeed: 5,
      icon: "sunny"
    },
    {
      location: "Sydney, Australia",
      temperature: 25,
      condition: "Windy",
      humidity: 70,
      windSpeed: 20,
      icon: "windy"
    }
  ];

  const fetchWeatherData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Randomly select weather data to simulate different locations/conditions
      const randomWeather = mockWeatherData[Math.floor(Math.random() * mockWeatherData.length)];
      
      // Add some randomness to temperature and wind
      const weatherWithVariation = {
        ...randomWeather,
        temperature: randomWeather.temperature + Math.floor(Math.random() * 10) - 5,
        windSpeed: randomWeather.windSpeed + Math.floor(Math.random() * 8) - 4
      };
      
      setWeather(weatherWithVariation);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="h-12 w-12 text-yellow-500" />;
      case 'rainy':
        return <CloudRain className="h-12 w-12 text-blue-500" />;
      case 'windy':
        return <Wind className="h-12 w-12 text-gray-500" />;
      default:
        return <Cloud className="h-12 w-12 text-gray-400" />;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div id="weather" className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Weather Widget</h3>
        <button
          onClick={fetchWeatherData}
          disabled={loading}
          className={`p-2 rounded-full transition-all duration-200 ${
            loading 
              ? 'bg-gray-100 cursor-not-allowed' 
              : 'bg-gradient-to-r from-teal-500 to-blue-500 hover:shadow-lg'
          }`}
        >
          <RefreshCw className={`h-5 w-5 ${loading ? 'text-gray-400 animate-spin' : 'text-white'}`} />
        </button>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Fetching weather data...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-8">
          <div className="text-red-500 mb-4">
            <Cloud className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchWeatherData}
            className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      )}

      {weather && !loading && (
        <div className="space-y-6">
          {/* Main Weather Info */}
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {getWeatherIcon(weather.condition)}
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">{weather.location}</h4>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Thermometer className="h-5 w-5 text-red-500" />
              <span className="text-3xl font-bold text-gray-900">{weather.temperature}°C</span>
            </div>
            <p className="text-gray-600">{weather.condition}</p>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Droplets className="h-5 w-5 text-blue-500" />
                <span className="font-semibold text-gray-900">Humidity</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">{weather.humidity}%</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Wind className="h-5 w-5 text-green-500" />
                <span className="font-semibold text-gray-900">Wind Speed</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{weather.windSpeed} km/h</p>
            </div>
          </div>

          {/* Last Updated */}
          {lastUpdated && (
            <div className="text-center text-sm text-gray-500">
              Last updated: {formatTime(lastUpdated)}
            </div>
          )}

          {/* API Info */}
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">
              This widget demonstrates real-time API data fetching. In production, this would connect to a live weather service.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;