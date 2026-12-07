// pages/advertiser.js
import React, { useState } from 'react';
import Header from '../components/Header';

// Dati fittizi per le AdCampaigns
const fakeAdCampaigns = [
  {
    id: 'campaign1',
    name: 'Summer Sale',
    products: ['Product 1', 'Product 2', 'Product 3'],
    startDate: '2024-06-01',
    endDate: '2024-06-15',
    targetAudience: 'Young Adults'
  },
  {
    id: 'campaign2',
    name: 'Summer Sale',
    products: ['Product 1', 'Product 2', 'Product 3'],
    startDate: '2024-06-01',
    endDate: '2024-06-15',
    targetAudience: 'Young Adults'
  },
  // Aggiungi qui altre campagne fittizie...
];

const AdvertiserPage = () => {
    const [selectedCampaignId, setSelectedCampaignId] = useState(null);
  
    const handleSelectCampaign = (campaignId) => {
      // Se l'ID selezionato è già quello attivo, deselezioniamolo (chiudi i dettagli)
      // Altrimenti, selezioniamo il nuovo ID (mostra i dettagli)
      setSelectedCampaignId(selectedCampaignId === campaignId ? null : campaignId);
    };
  
    return (
      <div className="container mx-auto p-4">
        <Header />
        <h2 className="text-xl font-bold my-4">Ad Campaigns</h2>
  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fakeAdCampaigns.map((campaign) => (
            <div key={campaign.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out">
              <h3 
                className="text-lg font-semibold mb-2 cursor-pointer" 
                onClick={() => handleSelectCampaign(campaign.id)}
              >
                {campaign.name}
              </h3>
              {selectedCampaignId === campaign.id && (
                <div className="mt-4">
                  <p><strong>Start Date:</strong> {campaign.startDate}</p>
                  <p><strong>End Date:</strong> {campaign.endDate}</p>
                  <p><strong>Target Audience:</strong> {campaign.targetAudience}</p>
                  <ul className="list-disc pl-5 space-y-2">
                    {campaign.products.map((product, index) => (
                      <li key={index} className="my-1">{product}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default AdvertiserPage;
