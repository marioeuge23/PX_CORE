const path = require("path");
const Sequelize = require('sequelize');

const config_file = process.env.DATABASE_CONFIG_PATH || path.resolve(path.join(__dirname, '..', 'config', 'config.json'));
const config = require(config_file);

const sequelize = new Sequelize(config.development || config);   // Rellene aqui ...


// Import Models

// Rellene aqui ...
const Patient = require('./patient')(sequelize);
const Hospital = require('./hospital')(sequelize);
const Doctor = require('./doctor')(sequelize);

// Relationships

// Rellene aqui ...
Hospital.hasMany(Patient, { foreignKey: 'hospitalId' });
Patient.belongsTo(Hospital, { foreignKey: 'hospitalId' });

Patient.belongsToMany(Doctor, { through: 'DoctorPatients', foreignKey: 'patientId' });
Doctor.belongsToMany(Patient, { through: 'DoctorPatients', foreignKey: 'doctorId' });

module.exports = exports = sequelize;
