// pages/ad-stats.js
import React, { useState } from 'react';
import Header from '../components/Header';

const AdStatsPage = () => {
  const [stats, setStats] = useState(null);

  const fetchStatistics = async () => {
    // Qui inserisci la logica per richiedere le statistiche dal tuo backend
    // Per l'esempio, useremo dei dati fittizi
    const fakeStats = {
      impressions: 5000,
      clicks: 500,
      conversions: 50,
      spend: 200
    };
    
    // Simula il recupero dati asincrono
    setTimeout(() => setStats(fakeStats), 1000);
  };

  return (
    <div className="container mx-auto p-4">
      <Header />
      <h2 className="text-xl font-bold my-4">Ad Statistics</h2>

      <button
        onClick={fetchStatistics}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Run Statistics
      </button>

      {stats && (
        <div className="mt-6 p-4 border border-gray-300 rounded">
          <h3 className="text-lg font-semibold">Campaign Statistics:</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Impressions: {stats.impressions}</li>
            <li>Clicks: {stats.clicks}</li>
            <li>Conversions: {stats.conversions}</li>
            <li>Spend: ${stats.spend}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdStatsPage;
