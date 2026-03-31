import React, { useState, useEffect } from 'react';

const WeatherInsights = () => {
  const [weather, setWeather] = useState({
    condition: 'Partly Cloudy',
    temp: 24,
    humidity: 65,
    rainfall: '12mm',
    forecast: 'Light showers expected tomorrow'
  });

  // Simulate weather update
  useEffect(() => {
    const interval = setInterval(() => {
      // In real app, fetch from API
      setWeather(prev => ({
        ...prev,
        temp: Math.floor(22 + Math.random() * 8)
      }));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="weather-insights">
      <div className="weather-header">
        <i className="fas fa-cloud-sun-rain"></i>
        <h3>Weather Insights</h3>
      </div>
      <div className="weather-main">
        <div className="weather-temp">
          <span className="temp-value">{weather.temp}°C</span>
          <span className="temp-condition">{weather.condition}</span>
        </div>
        <div className="weather-details">
          <div className="detail">
            <i className="fas fa-tint"></i>
            <span>Humidity: {weather.humidity}%</span>
          </div>
          <div className="detail">
            <i className="fas fa-cloud-rain"></i>
            <span>Rainfall: {weather.rainfall}</span>
          </div>
        </div>
      </div>
      <div className="weather-forecast">
        <i className="fas fa-chart-line"></i>
        <p>{weather.forecast}</p>
      </div>
      <button className="detailed-forecast">View 7-day Forecast →</button>

      <style>{`
        .weather-insights {
          background: white;
          border-radius: 28px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .weather-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .weather-header i {
          font-size: 1.8rem;
          color: #f5bc42;
        }

        .weather-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .weather-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eef5e9;
        }

        .weather-temp {
          text-align: center;
        }

        .temp-value {
          display: block;
          font-size: 2.5rem;
          font-weight: 800;
          color: #2b6e3c;
        }

        .temp-condition {
          font-size: 0.85rem;
          color: #7c9a6e;
        }

        .weather-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .detail {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #5e7254;
        }

        .weather-forecast {
          background: #f0f7eb;
          padding: 12px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .weather-forecast i {
          color: #2b6e3c;
          font-size: 1.2rem;
        }

        .weather-forecast p {
          font-size: 0.85rem;
          color: #1a2e17;
          margin: 0;
        }

        .detailed-forecast {
          width: 100%;
          background: transparent;
          border: 1.5px solid #2b6e3c;
          padding: 8px;
          border-radius: 40px;
          font-weight: 600;
          color: #2b6e3c;
          cursor: pointer;
          transition: all 0.2s;
        }

        .detailed-forecast:hover {
          background: #2b6e3c;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default WeatherInsights;