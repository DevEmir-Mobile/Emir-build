import React, { useState } from 'react';
import { MessageCircle, Menu, X } from 'lucide-react';

const Navbar = ({ handleWhatsAppClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="font-bold text-xl text-indigo-600 tracking-tight">Emir.buildd</div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#problema" className="text-gray-600 hover:text-indigo-600 font-medium transition">¿Por qué tenerla?</a>
                        <a href="#proceso" className="text-gray-600 hover:text-indigo-600 font-medium transition">Cómo funciona</a>
                        <button
                            onClick={handleWhatsAppClick}
                            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition transform hover:scale-105 shadow-md"
                        >
                            <MessageCircle size={18} />
                            Contactar
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 focus:outline-none p-2">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 shadow-lg">
                    <a href="#problema" onClick={() => setIsMenuOpen(false)} className="block py-3 text-gray-600 border-b border-gray-100">¿Por qué tenerla?</a>
                    <a href="#proceso" onClick={() => setIsMenuOpen(false)} className="block py-3 text-gray-600 border-b border-gray-100">Cómo funciona</a>
                    <button
                        onClick={handleWhatsAppClick}
                        className="mt-4 w-full bg-green-500 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2"
                    >
                        <MessageCircle size={20} />
                        Escríbeme al WhatsApp
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
