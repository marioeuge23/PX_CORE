const {models} = require('../models');

// Crear un doctor
exports.create = async function (name, surname, speciality) {
    // Rellene aqui ...
    const nuevoDoctor = await models.Doctor.create({
        name: name,
        surname: surname,
        speciality: speciality
    });
    return nuevoDoctor;
};


// Asigna un doctor y devuelve los datos del paciente
exports.assignDoctor = async function (patientId, doctorId) {
    // Rellene aqui ...
    const patient = await models.Patient.findByPk(patientId);
    const doctor = await models.Doctor.findByPk(doctorId);

    if (patient && doctor) {
        await patient.addDoctor(doctor);
    }

    return patient;
}

// Muestra los medicos de un paciente
exports.indexByPatient = async function (patientId) {
    // Rellene aqui ...
    const patient = await models.Patient.findByPk(patientId);
    
    if (patient) {
        const doctors = await patient.getDoctors();
        return doctors;
    }
    return [];
}
