// pages/admin.js
import React, { useState, useEffect} from 'react';
import Header from '../components/Header';
import AnalyticsButton from '../components/AnalyticsButton';


const AdminPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Funzione per recuperare i prodotti dal database
    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/products');
            const { products } = await res.json();
            setProducts(products);
        } catch (error) {
            setError('Non è stato possibile caricare i prodotti.');
            console.error('Errore nel caricamento dei prodotti:', error);
        }
        setLoading(false);
    };

    // Funzione placeholder per eseguire un'analisi
    const runAnalytics = async () => {
        // Qui inseriresti la logica per eseguire le analitiche e recuperare i dati
        console.log('Esecuzione analitiche...');
        // Per ora, stamperemo semplicemente un messaggio sulla console
    };

    // Carica i prodotti non appena la pagina è montata usando useEffect
    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <Header />
            <div className="container mx-auto p-4">
                <h1 className="text-xl font-bold mb-4">Gestione Prodotti</h1>
                
                {loading && <p>Caricamento prodotti...</p>}
                
                {error && <p className="text-red-500">{error}</p>}
                
                <button
                    onClick={fetchProducts}
                    disabled={loading}
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                >
                    {loading ? 'Caricamento...' : 'Carica Prodotti'}
                </button>

                <AnalyticsButton onRunAnalytics={runAnalytics} />

                <div className="mt-6">
                    {/* Visualizza i prodotti in una tabella */}
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Titolo
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    URL
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Prezzo
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {product.title}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <a href={product.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-800">
                                            {product.url}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        €{product.price}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
