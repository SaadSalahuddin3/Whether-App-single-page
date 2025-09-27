import React from 'react';

const WeatherDisplay = React.memo(({ data, loading, error }) => {
  if (loading) return <p>Loading... Please wait!!!!!</p>;
  if (error) return <p>{error}</p>;
  if (!data) return <p>No data available</p>;

  return (
    <div>
      <h2>{data.name}</h2>
      <p>{data.weather[0].description}</p>
      <p>Temperature: {data.main.temp}°C</p>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
        alt={data.weather[0].description}
      />
    </div>
  );
});

export default WeatherDisplay;
