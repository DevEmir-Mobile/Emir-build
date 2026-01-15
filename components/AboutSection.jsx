import React from 'react';
import ProfileImage from '../assets/foto-perfil.jpeg';

const AboutSection = () => {
    return (
        <section className="py-20 bg-indigo-50">
            <div className="max-w-4xl mx-auto px-4 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
                <div className="w-48 h-48 bg-gray-300 rounded-full shrink-0 overflow-hidden shadow-xl border-4 border-white mx-auto md:mx-0 relative">
                    <img src={ProfileImage} alt="Emir" className="w-full h-full object-cover" />
                </div>

                <div>
                    <h2 className="text-3xl font-bold mb-4">Trato directo, sin agencias raras</h2>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                        Hola, soy Emir. Entiendo perfectamente que tu negocio es personal. No soy una agencia gigante que te va a cobrar mensualmente por algo que no entiendes.
                    </p>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                        Mi objetivo es que tengas una herramienta útil, que pagues una sola vez y que te sirva para vender más desde el primer día. Hablamos de persona a persona.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <span className="bg-white px-4 py-2 rounded-full text-sm font-medium text-indigo-700 shadow-sm">Soporte por WhatsApp</span>
                        <span className="bg-white px-4 py-2 rounded-full text-sm font-medium text-indigo-700 shadow-sm">Sin palabras técnicas</span>
                        <span className="bg-white px-4 py-2 rounded-full text-sm font-medium text-indigo-700 shadow-sm">Enfoque en ventas</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
