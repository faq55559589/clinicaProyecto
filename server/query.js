const { sequelize } = require('./database');

// --- ESCRIBE TU CONSULTA SQL AQUÍ ---
const sql = `
  SELECT * FROM Appointments;
`;
// ------------------------------------

const runQuery = async () => {
    try {
        await sequelize.authenticate();
        // Execute the query
        const [results, metadata] = await sequelize.query(sql);

        console.log('--- Resultados de la Consulta ---');
        console.table(results);
        console.log('---------------------------------');
    } catch (error) {
        console.error('Error ejecutando la consulta:', error.message);
    } finally {
        await sequelize.close();
    }
};

runQuery();
