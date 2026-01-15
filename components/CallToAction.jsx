import React from 'react';
import { MessageCircle } from 'lucide-react';

const CallToAction = ({ handleWhatsAppClick }) => {
    return (
        <section className="py-24 bg-gray-900 text-white text-center px-4">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-extrabold mb-6">¿Lista/o para profesionalizar tu negocio?</h2>
                <p className="text-xl text-gray-300 mb-10">
                    Tu competencia ya se está actualizando. No te quedes atrás manejando todo por mensaje privado. Da el salto de calidad hoy.
                </p>
                <button
                    onClick={handleWhatsAppClick}
                    className="bg-green-500 hover:bg-green-600 text-white text-xl px-10 py-5 rounded-full font-bold shadow-2xl shadow-green-500/20 transform transition hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto"
                >
                    <MessageCircle size={24} />
                    Sí, quiero mi web ahora
                </button>
                <p className="mt-6 text-sm text-gray-500">
                    Consulta sin compromiso. Respondo rápido :)
                </p>
            </div>
        </section>
    );
};

export default CallToAction;
