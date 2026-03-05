import React, { useState } from 'react';
import './AppointmentForm.css';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        serviceType: '',
        notes: ''
    });
    const [status, setStatus] = useState(''); // 'loading', 'success', 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const response = await fetch('http://localhost:3000/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', date: '', time: '', serviceType: '', notes: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        }
    };

    return (
        <section id="appointment" className="section appointment-section">
            <div className="container">
                <div className="appointment-wrapper">
                    <div className="appointment-info">
                        <h2>Agenda tu Visita</h2>
                        <p>Estamos listos para atenderte. Completa el formulario y nos pondremos en contacto contigo para confirmar tu cita.</p>
                        <ul className="contact-details">
                            <li>📍 Av. Principal 123, Ciudad</li>
                            <li>📞 (555) 123-4567</li>
                            <li>✉️ contacto@dentalcare.com</li>
                        </ul>
                    </div>
                    <form className="appointment-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Nombre Completo</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Teléfono</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Fecha Preferida</label>
                                <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Hora Preferida</label>
                                <input type="time" name="time" value={formData.time} onChange={handleChange} required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Tipo de Servicio</label>
                            <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
                                <option value="">Seleccionar...</option>
                                <option value="Limpieza">Limpieza Dental</option>
                                <option value="Blanqueamiento">Blanqueamiento</option>
                                <option value="Ortodoncia">Ortodoncia</option>
                                <option value="Implantes">Implantes</option>
                                <option value="Otro">Otro</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Notas Adicionales</label>
                            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Enviando...' : 'Agendar Cita'}
                        </button>
                        {status === 'success' && <p className="success-msg">¡Cita solicitada con éxito! Te contactaremos pronto.</p>}
                        {status === 'error' && <p className="error-msg">Hubo un error. Por favor intenta nuevamente.</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
