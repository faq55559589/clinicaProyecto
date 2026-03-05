import React, { useState, useEffect } from 'react';
import { Smile } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <div className="logo">
                    <Smile className="logo-icon" size={32} />
                    <span>DentalCare</span>
                </div>
                <ul className="nav-links">
                    <li><a href="#hero">Inicio</a></li>
                    <li><a href="#services">Servicios</a></li>
                    <li><a href="#appointment">Citas</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
