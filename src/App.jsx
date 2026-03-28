import { useState } from 'react';

const CITIES = [
  { name: 'Chennai', url: 'https://www.accuweather.com/en/in/chennai/206671/weather-forecast/206671' },
  { name: 'New York', url: 'https://www.accuweather.com/en/us/new-york/10021/weather-forecast/349727' },
  { name: 'Kumbakonam', url: 'https://www.accuweather.com/en/in/kumbakonam/189088/weather-forecast/189088' },
  { name: 'Tiruchirappalli', url: 'https://www.accuweather.com/en/in/tiruchirappalli/206672/weather-forecast/206672' },
  { name: 'London', url: 'https://www.accuweather.com/en/gb/london/ec4a-2/weather-forecast/328328' },
  { name: 'Tokyo', url: 'https://www.accuweather.com/en/jp/tokyo/226396/weather-forecast/226396' },
  { name: 'Sydney', url: 'https://www.accuweather.com/en/au/sydney/22889/weather-forecast/22889' },
  { name: 'Dubai', url: 'https://www.accuweather.com/en/ae/dubai/323091/weather-forecast/323091' },
];

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleCityClick = (city) => {
    if (selectedCity?.name !== city.name) {
      setSelectedCity(city);
      setLoading(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 font-sans">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Weather Dashboard Training UI
          </h1>
          <p className="text-lg text-gray-500 font-medium">
            Click a city to view its weather dashboard
          </p>
        </div>

        <div className="px-8 pb-6 flex flex-wrap justify-center gap-4">
          {CITIES.map((city) => {
            const isActive = selectedCity?.name === city.name;
            return (
              <button
                key={city.name}
                onClick={() => handleCityClick(city)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ease-in-out border-2 cursor-pointer shadow-sm
                  ${
                    isActive
                      ? 'bg-white text-[#ff6b35] border-[#ff6b35]'
                      : 'bg-[#ff6b35] text-white border-[#ff6b35] hover:bg-[#e85a25] hover:border-[#e85a25] hover:shadow-md hover:-translate-y-0.5'
                  }
                `}
              >
                {city.name}
              </button>
            );
          })}
        </div>

        <div className="w-full px-8 pb-4">
          <hr className="border-t border-gray-200" />
        </div>

        <div className="p-8 pt-6 pb-12 bg-white flex flex-col items-center justify-center min-h-[640px] relative">
          {!selectedCity && (
            <div className="text-gray-400 text-lg flex flex-col items-center p-12 bg-gray-50 rounded-2xl shadow-sm border border-gray-100">
              <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span>Please select a city above to view the weather.</span>
            </div>
          )}

          {selectedCity && (
            <div className="w-full h-[600px] relative rounded-xl overflow-hidden shadow-inner bg-gray-50 border border-gray-200">
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10 transition-opacity duration-300">
                  <div className="flex flex-col items-center gap-4">
                    <svg className="animate-spin h-10 w-10 text-[#ff6b35]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-[#ff6b35] font-semibold tracking-wide bg-white px-5 py-2 rounded-full border border-orange-100 shadow-sm">
                      Loading weather dashboard...
                    </span>
                  </div>
                </div>
              )}
              <iframe
                src={selectedCity.url}
                className={`w-full h-full border-none transition-opacity duration-500 ease-in-out ${loading ? 'opacity-0' : 'opacity-100'}`}
                title={`Weather in ${selectedCity.name}`}
                onLoad={() => setLoading(false)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
