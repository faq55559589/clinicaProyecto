const { sequelize } = require('./database');
const Service = require('./models/Service');

const seedData = async () => {
    try {
        await sequelize.sync({ force: true }); // Reset database

        const services = [
            {
                title: 'Limpieza Dental',
                description: 'Eliminación de placa y sarro para una sonrisa saludable.',
                icon: 'sparkles',
                price: 50.00
            },
            {
                title: 'Blanqueamiento',
                description: 'Tratamiento profesional para aclarar el tono de tus dientes.',
                icon: 'diamond',
                price: 120.00
            },
            {
                title: 'Ortodoncia',
                description: 'Corrección de la posición de los dientes y la mandíbula.',
                icon: 'braces',
                price: 2500.00
            },
            {
                title: 'Implantes',
                description: 'Reemplazo de dientes perdidos con resultados naturales.',
                icon: 'implant',
                price: 800.00
            },
            {
                title: 'Extracciones',
                description: 'Extracción segura y sin dolor de dientes dañados.',
                icon: 'tooth-crack',
                price: 80.00
            },
            {
                title: 'Consulta General',
                description: 'Revisión completa de tu salud bucal.',
                icon: 'stethoscope',
                price: 30.00
            }
        ];

        await Service.bulkCreate(services);
        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
