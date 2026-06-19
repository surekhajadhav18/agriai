import { useEffect, useState } from 'react';
import { FiCloudRain, FiMapPin, FiWind } from 'react-icons/fi';
import { publicApi } from '../../services/api.js';

export default function WeatherWidget() {
  const [location, setLocation] = useState('Pune');
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let active = true;
    publicApi.weather(location)
      .then(({ data }) => active && setWeather(data))
      .catch(() => active && setWeather({
        location,
        temperature: 28,
        humidity: 66,
        rainChance: 34,
        windSpeed: 12,
        forecast: 'Partly cloudy',
      }));
    return () => { active = false; };
  }, [location]);

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-200">
      <label className="flex items-center gap-1">
        <FiMapPin className="text-leaf" />
        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          className="rounded-md border border-emerald-900/10 bg-white px-2 py-1 outline-none dark:border-white/10 dark:bg-white/10"
        >
          {['Pune', 'Delhi', 'Bengaluru', 'Hyderabad', 'Nagpur'].map((city) => <option key={city}>{city}</option>)}
        </select>
      </label>
      <span>{weather?.temperature ?? '--'} C</span>
      <span>{weather?.humidity ?? '--'}% humidity</span>
      <span className="inline-flex items-center gap-1"><FiCloudRain /> {weather?.rainChance ?? '--'}%</span>
      <span className="inline-flex items-center gap-1"><FiWind /> {weather?.windSpeed ?? '--'} km/h</span>
      <span>{weather?.forecast ?? 'Loading forecast'}</span>
    </div>
  );
}
