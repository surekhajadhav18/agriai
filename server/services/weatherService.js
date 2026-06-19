export async function getWeather(location) {
  return {
    location,
    temperature: 28,
    humidity: 66,
    rainChance: 34,
    windSpeed: 12,
    forecast: 'Partly cloudy with moderate field moisture',
  };
}
