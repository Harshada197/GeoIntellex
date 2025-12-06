import React from 'react';

export const Footer = () => (
    <footer className="bg-gray-900 bg-opacity-80 border-t border-gray-800 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} GeoIntellix Project. Inspired by ISRO's Vision.</p>
            <p className="mt-1">Powered by GeoChat LLM Technology for advanced Remote Sensing Analysis.</p>
        </div>
    </footer>
);