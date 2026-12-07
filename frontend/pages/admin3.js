import React, { useState } from 'react';

const AdminPage = () => {
    const [products, setProducts] = useState([
        { id: '1', title: 'Prodotto 1', url: 'http://example.com/prodotto1', price: 100 },
        // Aggiungi altri prodotti fittizi qui
    ]);
    const [campaigns, setCampaigns] = useState([
        { id: '1', name: 'Campagna 1', products: ['Prodotto 1', 'Prodotto 2'], startDate: '2024-01-01', endDate: '2024-01-31', targetAudience: 'Adulti' },
        // Aggiungi altre campagne fittizie qui
    ]);
    const [advertisedProducts, setAdvertisedProducts] = useState([
        { id: '1', title: 'Prodotto 1' },
        // Aggiungi altri advertised products fittizi qui
    ]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState({ products: [], campaigns: [], advertisedProducts: [] });

    const [newProduct, setNewProduct] = useState({ title: '', url: '', price: '' });
    const [newCampaign, setNewCampaign] = useState({ name: '', products: [], startDate: '', endDate: '', targetAudience: '' });
    const [newAdvertisedProduct, setNewAdvertisedProduct] = useState({ title: '' });

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearch = () => {
        // Filtro dei risultati basato sul termine di ricerca
        const filteredProducts = products.filter(p => p.title.includes(searchTerm));
        const filteredCampaigns = campaigns.filter(c => c.name.includes(searchTerm));
        const filteredAdvertisedProducts = advertisedProducts.filter(ap => ap.title.includes(searchTerm));

        setSearchResults({ products: filteredProducts, campaigns: filteredCampaigns, advertisedProducts: filteredAdvertisedProducts });
    };

    const addProduct = () => {
        // Aggiungi il nuovo prodotto all'array dei prodotti
        setProducts([...products, newProduct]);
        setNewProduct({ title: '', url: '', price: '' }); // Resetta il form
    };

    const addCampaign = () => {
        // Aggiungi la nuova campagna all'array delle campagne
        setCampaigns([...campaigns, newCampaign]);
        setNewCampaign({ name: '', products: [], startDate: '', endDate: '', targetAudience: '' }); // Resetta il form
    };

    const addAdvertisedProduct = () => {
        // Aggiungi il nuovo advertised product all'array degli advertised products
        setAdvertisedProducts([...advertisedProducts, newAdvertisedProduct]);
        setNewAdvertisedProduct({ title: '' }); // Resetta il form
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
            <h1 className="text-2xl font-bold mb-6">Gestione Amministratore</h1>

            {/* Form per l'aggiunta di prodotti */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Aggiungi Nuovo Prodotto</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <input type="text" value={newProduct.title} placeholder="Titolo Prodotto" onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })} className="p-2 border rounded" />
                    <input type="text" value={newProduct.url} placeholder="URL Prodotto" onChange={(e) => setNewProduct({ ...newProduct, url: e.target.value })} className="p-2 border rounded" />
                    <input type="text" value={newProduct.price} placeholder="Prezzo Prodotto" onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="p-2 border rounded" />
                </div>
                <button onClick={addProduct} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Aggiungi Prodotto</button>
            </div>


{/* Form per l'aggiunta di campagne */}
<div className="mb-8">
<h2 className="text-xl font-semibold mb-4">Aggiungi Nuova Campagna</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <input type="text" value={newCampaign.name} placeholder="Nome Campagna" onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })} />
    <input type="text" value={newCampaign.startDate} placeholder="Data Inizio (YYYY-MM-DD)" onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })} className="p-2 border rounded"/>
    <input type="text" value={newCampaign.endDate} placeholder="Data Fine (YYYY-MM-DD)" onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })} className="p-2 border rounded"/>
    <input type="text" value={newCampaign.targetAudience} placeholder="Target Audience" onChange={(e) => setNewCampaign({ ...newCampaign, targetAudience: e.target.value })} className="p-2 border rounded"/>
    </div>
    <button onClick={addCampaign}className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Aggiungi Campagna</button>
</div>

{/* Form per l'aggiunta di advertised products */}
<div className="mb-8">
<h2 className="text-xl font-semibold mb-4">Aggiungi Nuovo AdvProduct</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <input type="text" value={newAdvertisedProduct.title} placeholder="Titolo Advertised Product" onChange={(e) => setNewAdvertisedProduct({ ...newAdvertisedProduct, title: e.target.value })} className="p-2 border rounded"/>
    </div>
    <button onClick={addAdvertisedProduct}className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Aggiungi Advertised Product</button>
</div>

    );
};

export default AdminPage;

