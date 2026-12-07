// components/Header.js
// components/Header.js

import React from 'react';
import Link from 'next/link';

const Header = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto flex items-center justify-start p-2">
                <Link href="/" passHref>
                    <img src="/A.I. Gifter.png" alt="Logo" style={{ height: '20px' }} className="h-1 mr-1 cursor-pointer" />
                </Link>
                {/* Aggiungi qui ulteriori elementi di navigazione se necessario */}
                <span className="text-white text-xl font-bold">A.I Gifter</span>
                <h1 className="text-lg text-gray-800 font-semibold">Pannello di Amministrazione</h1>
            </div>
        </header>
    );
};

export default Header;

