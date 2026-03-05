import React, { useEffect, useState } from 'react';
import { Sparkles, Diamond, Stethoscope, Activity, Heart, Shield } from 'lucide-react'; // Import potential icons
import './Services.css';

const iconMap = {
    'sparkles': Sparkles,
    'diamond': Diamond,
    'braces': Activity, // Fallback or specific icon
    'implant': Shield,
    'tooth-crack': Heart,
    'stethoscope': Stethoscope
};

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/services')
            .then(res => res.json())
            .then(data => {
                setServices(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching services:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="loading">Cargando servicios...</div>;
    }

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="section-header">
                    <h2>Nuestros Servicios</h2>
                    <p>Soluciones dentales integrales para mantener tu sonrisa brillante.</p>
                </div>
                <div className="services-grid">
                    {services.map(service => {
                        const IconComponent = iconMap[service.icon] || Sparkles;
                        return (
                            <div key={service.id} className="service-card">
                                <div className="icon-wrapper">
                                    <IconComponent size={32} />
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                {service.price && <span className="price">Desde ${service.price}</span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
