import React from 'react';
import { Smile, Facebook, Twitter, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <div className="logo">
                        <Smile className="logo-icon" size={24} />
                        <span>DentalCare</span>
                    </div>
                    <p>Cuidando tu sonrisa con profesionalismo y dedicación desde 2023.</p>
                </div>
                <div className="footer-links">
                    <h4>Enlaces Rápidos</h4>
                    <ul>
                        <li><a href="#hero">Inicio</a></li>
                        <li><a href="#services">Servicios</a></li>
                        <li><a href="#appointment">Citas</a></li>
                    </ul>
                </div>
                <div className="footer-social">
                    <h4>Síguenos</h4>
                    <div className="social-icons">
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Instagram size={20} /></a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} DentalCare. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
