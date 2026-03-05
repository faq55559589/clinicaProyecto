const { sequelize } = require('./database');
const Appointment = require('./models/Appointment');

const checkAppointments = async () => {
    try {
        await sequelize.sync();
        const appointments = await Appointment.findAll({ raw: true });
        console.log('--- Citas Encontradas ---');
        if (appointments.length === 0) {
            console.log('No hay citas registradas aún.');
        } else {
            console.table(appointments);
        }
    } catch (error) {
        console.error('Error al leer la base de datos:', error);
    }
};

checkAppointments();
