import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = ({ handleWhatsAppClick }) => {
    return (
        <header className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-pink-100 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6 border border-indigo-100">
                    Especial para Manicuristas, Coaches y Profesionales
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                    Deja de perder clientes por no verte <span className="text-indigo-600">profesional</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Te diseño una página web simple, moderna y lista para vender tus servicios. Sin complicaciones técnicas. Tú te encargas de tus clientes, yo de tu imagen digital.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={handleWhatsAppClick}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-lg px-8 py-4 rounded-xl font-bold transition shadow-lg hover:shadow-indigo-200 flex justify-center items-center gap-2"
                    >
                        Quiero mi web profesional
                        <ArrowRight size={20} />
                    </button>
                    <a href="#demo" className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-lg px-8 py-4 rounded-xl font-bold transition flex justify-center items-center">
                        Ver ejemplos
                    </a>
                </div>

                <div className="mt-8 flex justify-center items-center gap-2 text-sm text-gray-500">
                    <CheckCircle size={16} className="text-green-500" /> Listo en 48hs
                    <span className="mx-2">•</span>
                    <CheckCircle size={16} className="text-green-500" /> Pago único
                </div>
            </div>
        </header>
    );
};

export default Hero;
