const express = require('express');
const cors = require('cors');
const { sequelize } = require('./database');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const servicesRoutes = require('./routes/services');
const appointmentsRoutes = require('./routes/appointments');

app.use('/api/services', servicesRoutes);
app.use('/api/appointments', appointmentsRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('Dental Clinic API is running');
});

// Start Server
const startServer = async () => {
    try {
        await sequelize.sync(); // Sync database models
        console.log('Database connected and synced');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
