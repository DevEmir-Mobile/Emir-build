import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-gray-500 py-12 px-4 text-center border-t border-gray-900">
            <p className="mb-4">© {new Date().getFullYear()} Emir.buildd. Todos los derechos reservados.</p>
            <p className="text-sm">Diseñado para potenciar negocios reales.</p>
        </footer>
    );
};

export default Footer;
