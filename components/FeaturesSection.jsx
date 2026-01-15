import React from 'react';
import { Star, CheckCircle, Image as ImageIcon, Heart, Smartphone, Calendar, MessageCircle } from 'lucide-react';

const FeaturesSection = ({ handleWhatsAppClick }) => {
    return (
        <section id="demo" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Qué tendrá tu página?</h2>
                    <p className="text-gray-600 text-lg">Todo lo necesario para verte pro, sin relleno innecesario.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "Foto de perfil y Bio", desc: "Presentación corta y profesional de quién eres.", icon: <Star size={24} className="text-indigo-600" /> },
                        { title: "Catálogo de Servicios", desc: "Tus tratamientos, clases o servicios con sus precios.", icon: <CheckCircle size={24} className="text-indigo-600" /> },
                        { title: "Galería de Trabajos", desc: "Espacio para lucir tus mejores fotos.", icon: <ImageIcon size={24} className="text-indigo-600" /> },
                        { title: "Testimonios", desc: "Opiniones de clientes felices para dar confianza.", icon: <Heart size={24} className="text-indigo-600" /> },
                        { title: "Ubicación / Área", desc: "Mapa o zona donde prestas servicio.", icon: <Smartphone size={24} className="text-indigo-600" /> },
                        { title: "Enlace 'Link in Bio'", desc: "Un solo link para poner en tu Instagram.", icon: <Calendar size={24} className="text-indigo-600" /> },
                    ].map((item, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                            <div className="bg-indigo-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                {item.icon}
                            </div>
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-500 mb-6 italic">"Es como tener un recepcionista digital trabajando por ti"</p>
                    <button
                        onClick={handleWhatsAppClick}
                        className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold inline-flex items-center gap-2 transition transform hover:scale-105 shadow-lg shadow-green-200"
                    >
                        <MessageCircle size={20} />
                        Quiero empezar mi página
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
