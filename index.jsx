import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import FeaturesSection from './components/FeaturesSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App = () => {
    // Acción simulada de WhatsApp
    const handleWhatsAppClick = () => {
        window.open('https://wa.me/5493826409266?text=Hola,%20quiero%20info%20sobre%20mi%20landing%20page', '_blank');
    };

    return (
        <div className="font-sans text-gray-800 bg-gray-50 antialiased overflow-x-hidden">
            <Navbar handleWhatsAppClick={handleWhatsAppClick} />
            <Hero handleWhatsAppClick={handleWhatsAppClick} />
            <ProblemSection />
            <SolutionSection />
            <FeaturesSection handleWhatsAppClick={handleWhatsAppClick} />
            <ProcessSection />
            <AboutSection />
            <CallToAction handleWhatsAppClick={handleWhatsAppClick} />
            <Footer />
        </div>
    );
};

export default App;
