import React from 'react';

const SolutionSection = () => {
    return (
        <section className="py-20 bg-indigo-900 text-white">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Tu nueva Web: Tu tarjeta de presentación digital</h2>
                <p className="text-indigo-200 text-xl max-w-3xl mx-auto mb-16">
                    No necesitas una web compleja estilo Amazon. Necesitas una página clara, bonita y directa que funcione como tu asistente virtual 24/7.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-indigo-800/50 p-8 rounded-2xl border border-indigo-700 hover:bg-indigo-800 transition">
                        <div className="bg-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">1</div>
                        <h3 className="text-xl font-bold mb-3">Tus servicios claros</h3>
                        <p className="text-indigo-200">Una lista de precios y servicios ordenada. El cliente ya sabe qué quiere y cuánto cuesta antes de escribirte.</p>
                    </div>
                    <div className="bg-indigo-800/50 p-8 rounded-2xl border border-indigo-700 hover:bg-indigo-800 transition">
                        <div className="bg-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">2</div>
                        <h3 className="text-xl font-bold mb-3">Tus mejores trabajos</h3>
                        <p className="text-indigo-200">Una galería seleccionada con tus mejores fotos. Muestra tu talento sin que tengan que hacer scroll infinito.</p>
                    </div>
                    <div className="bg-indigo-800/50 p-8 rounded-2xl border border-indigo-700 hover:bg-indigo-800 transition">
                        <div className="bg-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">3</div>
                        <h3 className="text-xl font-bold mb-3">Contacto directo</h3>
                        <p className="text-indigo-200">Un botón gigante de WhatsApp que abre el chat con un mensaje pre-escrito. Cero fricción para agendar.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolutionSection;
