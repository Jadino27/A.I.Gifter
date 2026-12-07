// pages/AdminPage.js
import React, { useState, useEffect } from 'react';

const AdminPage = () => {
    const [products, setProducts] = useState([
        { id: '1', title: 'Prodotto 1', url: 'http://example.com/prodotto1', price: 100 },
        // Aggiungi altri prodotti fittizi qui
    ]);
    const [campaigns, setCampaigns] = useState([
        { id: '1', name: 'Campagna 1', products: ['Prodotto 1', 'Prodotto 2'], startDate: '2024-01-01', endDate: '2024-01-31', targetAudience: 'Adulti' },
        // Aggiungi altre campagne fittizie qui
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        // Qui inserisci la logica per ottenere i prodotti dal backend
        // Placeholder: Simula il caricamento dei prodotti
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };

    const addProduct = async () => {
        // Logica per aggiungere un nuovo prodotto al backend
        console.log('Aggiunta nuovo prodotto');
    };

    const removeProduct = async (productId) => {
        // Logica per rimuovere un prodotto dal backend
        console.log('Rimozione prodotto:', productId);
        setProducts(products.filter(product => product.id !== productId));
    };

    const addCampaign = async () => {
        // Logica per aggiungere una nuova campagna pubblicitaria al backend
        console.log('Aggiunta nuova campagna');
    };

    const removeCampaign = async (campaignId) => {
        // Logica per rimuovere una campagna pubblicitaria dal backend
        console.log('Rimozione campagna:', campaignId);
        setCampaigns(campaigns.filter(campaign => campaign.id !== campaignId));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-xl font-bold mb-4">Gestione Amministratore</h1>

            {loading && <p>Caricamento...</p>}
            {error && <p className="text-red-500">{error}</p>}

            <div>
                <button onClick={addProduct} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                    Aggiungi Prodotto
                </button>
            </div>

            <div className="mt-6">
                <h2 className="text-lg font-bold">Prodotti Esistenti</h2>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th>Titolo</th>
                            <th>URL</th>
                            <th>Prezzo</th>
                            <th>Azioni</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.title}</td>
                                <td><a href={product.url} target="_blank" rel="noreferrer">{product.url}</a></td>
                                <td>€{product.price}</td>
                                <td>
                                    <button onClick={() => removeProduct(product.id)} className="text-red-500">Rimuovi</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <button onClick={addCampaign} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                    Aggiungi Campagna
                </button>
            </div>

            <div className="mt-6">
                <h2 className="text-lg font-bold">Campagne Pubblicitarie</h2>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Prodotti</th>
                            <th>Data Inizio</th>
                            <th>Data Fine</th>
                            <th>Target</th>
                            <th>Azioni</th>
                        </tr>
                    </thead>
                    <tbody>
                        {campaigns.map(campaign => (
                            <tr key={campaign.id}>
                                <td>{campaign.name}</td>
                                <td>{campaign.products.join(', ')}</td>
                                <td>{campaign.startDate}</td>
                                <td>{campaign.endDate}</td>
                                <td>{campaign.targetAudience}</td>
                                <td>
                                    <button onClick={() => removeCampaign(campaign.id)} className="text-red-500">Rimuovi</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPage;



