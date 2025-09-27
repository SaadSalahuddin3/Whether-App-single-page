import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import useFetch from './components/useFetch';
import './App.css'

const App = () => {
  const [city, setCity] = useState('');
  const apiKey = '38ac76f93436fd9cd04dfcbf680390d8';  
  const apiUrl = city
    ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    : null;

  const { data, loading, error } = useFetch(apiUrl);

  const handleSearch = (cityName) => {
    setCity(cityName);
  };

  return (
    <div>
      <h1>QuickWeather</h1>
      <SearchBar onSearch={handleSearch} />
      <WeatherDisplay data={data} loading={loading} error={error} />
    </div>
  );
};

export default App;
