import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <div className="hero-text">
                    <h1>Tu Sonrisa, <br /> Nuestra Pasión</h1>
                    <p>Cuidado dental moderno y compasivo para toda la familia. Tecnología de punta y profesionales expertos.</p>
                    <a href="#appointment" className="btn btn-primary">Agenda tu Cita</a>
                </div>
                <div className="hero-image">
                    {/* Placeholder for illustration */}
                    <div className="image-placeholder">
                        <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Dental Clinic" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
