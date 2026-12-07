import React, { useState } from 'react';

const AdminManagePage = () => {
    const [products, setProducts] = useState([
        { id: '1', title: 'Prodotto 1', url: 'http://example.com/prodotto1', price: 100 },
        // Aggiungi qui i dati fittizi dei prodotti
    ]);
    const [campaigns, setCampaigns] = useState([
        // Aggiungi qui i dati fittizi delle campagne
    ]);
    const [advertisedProducts, setAdvertisedProducts] = useState([
        // Aggiungi qui i dati fittizi degli AdvertisedProducts
    ]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState({ products: [], campaigns: [], advertisedProducts: [] });

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearch = () => {
        const filteredProducts = products.filter(p => p.title.includes(searchTerm));
        const filteredCampaigns = campaigns.filter(c => c.name.includes(searchTerm));
        const filteredAdvertisedProducts = advertisedProducts.filter(ap => ap.title.includes(searchTerm));
        setSearchResults({ products: filteredProducts, campaigns: filteredCampaigns, advertisedProducts: filteredAdvertisedProducts });
    };

    const removeProduct = (productId) => {
        setProducts(products.filter(product => product.id !== productId));
    };

    const removeCampaign = (campaignId) => {
        setCampaigns(campaigns.filter(campaign => campaign.id !== campaignId));
    };

    const removeAdvertisedProduct = (advertisedProductId) => {
        setAdvertisedProducts(advertisedProducts.filter(ap => ap.id !== advertisedProductId));
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Search and delete</h1>

            <div className="mb-4">
                <input 
                    type="text" 
                    value={searchTerm} 
                    onChange={handleSearchChange} 
                    placeholder="Search for products, campaigns, or advertised products" 
                    className="p-2 border rounded mr-2"
                />
                <button onClick={handleSearch} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Searc</button>
            </div>

            <div className="search-results">
                <h2 className="text-xl font-semibold mb-2">Products results</h2>
                {searchResults.products.map(product => (
                    <div key={product.id} className="mb-2">
                        {product.title}
                        <button onClick={() => removeProduct(product.id)} className="ml-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded">Rimuovi</button>
                    </div>
                ))}

                <h2 className="text-xl font-semibold mb-2">AdCampaign results</h2>
                {searchResults.campaigns.map(campaign => (
                    <div key={campaign.id} className="mb-2">
                        {campaign.name}
                        <button onClick={() => removeCampaign(campaign.id)} className="ml-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded">Rimuovi</button>
                    </div>
                ))}

                <h2 className="text-xl font-semibold mb-2">AdvertisedProducts results</h2>
                {searchResults.advertisedProducts.map(ap => (
                    <div key={ap.id} className="mb-2">
                        {ap.title}
                        <button onClick={() => removeAdvertisedProduct(ap.id)} className="ml-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded">Rimuovi</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminManagePage;
