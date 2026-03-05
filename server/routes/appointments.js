const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// POST /api/appointments
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, date, time, serviceType, notes } = req.body;

        // Basic validation could go here

        const newAppointment = await Appointment.create({
            name,
            email,
            phone,
            date,
            time,
            serviceType,
            notes
        });

        res.status(201).json({ message: 'Cita agendada con éxito', appointment: newAppointment });
    } catch (error) {
        console.error('Error creating appointment:', error);
        res.status(500).json({ error: 'Error al agendar la cita' });
    }
});

// GET /api/appointments (Admin use)
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.findAll({ order: [['date', 'ASC'], ['time', 'ASC']] });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching appointments' });
    }
});

module.exports = router;
