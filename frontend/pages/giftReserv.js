import React, { useState } from 'react';

const GiftReservationPage = () => {
    // Dati fittizi per le gift reservations, ora con elenco di prodotti e chi ha prenotato
    const fakeGiftReservations = [
        { id: '1', items: ['Book', 'Watch'], reservedBy: 'Alice' },
        { id: '2', items: ['Camera', 'Headphones'], reservedBy: 'Bob' },
        // Altre gift reservations fittizie
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState(fakeGiftReservations);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearch = () => {
        const filteredGiftReservations = fakeGiftReservations.filter(reservation => 
            reservation.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase())) || 
            reservation.reservedBy.toLowerCase().includes(searchTerm.toLowerCase()));
        setSearchResults(filteredGiftReservations);
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Gift Reservations</h1>

            <input 
                type="text" 
                value={searchTerm} 
                onChange={handleSearchChange} 
                placeholder="Search for items or reserved by in gift reservations" 
                className="p-2 border rounded mr-2"
            />
            <button onClick={handleSearch} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Search</button>

            <div className="search-results mt-4">
                {searchResults.map(reservation => (
                    <div key={reservation.id} className="mb-4 border-b pb-4">
                        <h2 className="text-lg font-semibold">Items:</h2>
                        <ul>
                            {reservation.items.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                        <p>Reserved by: {reservation.reservedBy}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GiftReservationPage;


