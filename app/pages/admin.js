import React, { useState, useEffect } from 'react';
import styles from '../styles/adminPage.module.css';

const AdminPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [analyticsResult, setAnalyticsResult] = useState(null);
    const [analyticsData, setAnalyticsData] = useState([]);
    const [selectedAnalytic, setSelectedAnalytic] = useState('');

    const runAnalytics = async (analyticName) => {
        setSelectedAnalytic(analyticName);
        setLoading(true);
        try {
            const res = await fetch(`/api/analytics?analyticName=${analyticName}`);
            const data = await res.json();
            setAnalyticsData(data);
        } catch (error) {
            setError('Errore nell\'esecuzione delle analisi.');
            console.error('Errore nell\'esecuzione delle analisi:', error);
        }
        setLoading(false);
    };

    // Function to render analytics data based on selected analytic
    const renderAnalyticsData = () => {
        if (selectedAnalytic === 'adCampaignPerformance') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Campaign Name</th>
                            <th>Total Clicks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.campaignName}</td>
                                <td>{item.totalClicks}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if (selectedAnalytic === 'averagePriceInWishlists') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Average Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.averagePrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if (selectedAnalytic === 'adCampaignEfficiency') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Campaign Name</th>
                            <th>Budget</th>
                            <th>Efficiency</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.campaignName}</td>
                                <td>{item.campaignBudget}</td>
                                <td>{item.efficiency}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if (selectedAnalytic === 'averageProductsPerUser') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Average Products Per User</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.averageProductsPerUser}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if (selectedAnalytic === 'frequentTagsInWishlists') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Tag</th>
                            <th>Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.tag}</td>
                                <td>{item.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if(selectedAnalytic === 'mostCommonTagsInGiftReservations') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Tag</th>
                            <th>Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.tag}</td>
                                <td>{item.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if(selectedAnalytic === 'mostReservedProducts') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Total Reservations</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.productName}</td>
                                <td>{item.totalReservations}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }

        if(selectedAnalytic === 'runPopularProducts') {
            return (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.productName}</td>
                                <td>{item.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        }


    };

 const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/products');
            const { products } = await res.json();
            setProducts(products);
        } catch (error) {
            setError('It was not possible to load the products.');
            console.error('Error in loading Products: ', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <div className={styles.container}>
                <h1 className={styles.heading}>Product Management</h1>
                {/* ... */}
                <button
                    onClick={fetchProducts}
                    disabled={loading}
                    className={`${styles.button} ${styles.buttonLoad}`}
                >
                    {loading ? 'Loading...' : 'Load Products'}
                </button>


                <button
                    onClick={() => runAnalytics('adCampaignPerformance')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Ad Campaign Performance
                </button>

                <button
                    onClick={() => runAnalytics('averagePriceInWishlists')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Average Price in Wishlists
                </button>
                
                <button
                    onClick={() => runAnalytics('adCampaignEfficiency')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Ad Campaign Efficiency
                </button>

                <button
                    onClick={() => runAnalytics('averageProductsPerUser')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Average Products Per User
                </button>

                <button
                    onClick={() => runAnalytics('frequentTagsInWishlists')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Frequent Tags in Wishlists
                </button>

                <button
                    onClick={() => runAnalytics('mostCommonTagsInGiftReservations')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Most Common Tags in Gift Reservations
                </button>

                <button
                    onClick={() => runAnalytics('mostReservedProducts')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Most Reserved Products
                </button>

                <button
                    onClick={() => runAnalytics('runPopularProducts')}
                    className={`${styles.button} ${styles.buttonAnalytics}`}
                >
                    Run Most Popular Products
                </button>
                

                {/* Display analytics results */}
                <div className="mt-6">
                    {renderAnalyticsData()}
                </div>

                <div className="mt-6">
                    <table className={styles.table}>
                        <thead className={styles.tableHeader}>
                            {/* ... */}
                        </thead>
                        <tbody className={styles.tableRow}>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className={styles.tableCell}>
                                        {product.title}
                                    </td>
                                    <td className={styles.tableCell}>
                                        <a href={product.url} target="_blank" rel="noreferrer" className={styles.link}>
                                            {product.url}
                                        </a>
                                    </td>
                                    <td className={styles.tableCell}>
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
