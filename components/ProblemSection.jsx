import React from 'react';
import { Clock, Smartphone, Image as ImageIcon } from 'lucide-react';

const ProblemSection = () => {
    return (
        <section id="problema" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <div className="bg-gray-100 rounded-2xl p-6 md:p-8 relative">
                            {/* Mockup de Chat */}
                            <div className="bg-white rounded-xl p-4 shadow-sm mb-4 max-w-xs ml-auto border border-gray-100">
                                <p className="text-xs text-gray-400 mb-1">Cliente Potencial</p>
                                <p className="text-sm text-gray-700">Hola, ¿me pasas precios?</p>
                            </div>
                            <div className="bg-indigo-50 rounded-xl p-4 shadow-sm mb-4 max-w-xs mr-auto border border-indigo-100">
                                <p className="text-xs text-indigo-400 mb-1">Tú (hace 3 horas)</p>
                                <p className="text-sm text-gray-700">Hola! Sí, te escribo en un rato que estoy trabajando...</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm max-w-xs ml-auto border border-gray-100">
                                <p className="text-xs text-gray-400 mb-1">Cliente Potencial</p>
                                <p className="text-sm text-gray-700">Uh, dale... (visto hace 1 hora)</p>
                            </div>

                            {/* Etiqueta flotante */}
                            <div className="absolute -bottom-4 -right-4 bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold text-sm shadow-sm rotate-3 transform">
                                ¡Venta perdida! 😡
                            </div>
                        </div>
                    </div>

                    <div className="order-1 md:order-2">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">¿Te sientes identificado con esto?</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="bg-red-50 p-3 rounded-lg h-fit">
                                    <Clock className="text-red-500" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Pierdes tiempo repitiendo lo mismo</h3>
                                    <p className="text-gray-600">Copiar y pegar precios, horarios y fotos una y otra vez por mensaje privado agota a cualquiera.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-red-50 p-3 rounded-lg h-fit">
                                    <Smartphone className="text-red-500" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Tu perfil no refleja tu calidad</h3>
                                    <p className="text-gray-600">Haces un trabajo increíble, pero si solo tienes un Instagram desordenado, muchos clientes no confiarán en ti.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-red-50 p-3 rounded-lg h-fit">
                                    <ImageIcon className="text-red-500" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Todo está disperso</h3>
                                    <p className="text-gray-600">Tus mejores trabajos quedaron abajo en el feed y nadie los ve. Tus clientes no encuentran fácil lo que ofreces.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
