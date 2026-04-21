const {models} = require('../models');

// Muestra la informacion de un paciente
exports.read = async function (patientId) {
    // Rellene aqui ...
    const paciente = await models.Patient.findByPk(patientId);
    return paciente;
}

// Crea un paciente en un hospital
exports.create = async function (hospitalId, name, surname, dni) {
    // Rellene aqui ...
    const nuevoPaciente = await models.Patient.create({
        hospitalId: hospitalId,
        name: name,
        surname: surname,
        dni: dni
    });
    return nuevoPaciente;
}

// Actualiza un paciente
exports.update = async function (patientId, name, surname, dni) {
    // Rellene aqui ...
    const paciente = await models.Patient.findByPk(patientId);
    
    if (paciente) {
        paciente.name = name;
        paciente.surname = surname;
        paciente.dni = dni;
        await paciente.save();
    }
    
    return paciente;
}

// Borra un paciente
exports.delete = async function (patientId) {
    // Rellene aqui ...
    const resultado = await models.Patient.destroy({
        where: {
            id: patientId
        }
    });
    return resultado;
}


// Buscar pacientes de un hospital ordenados por el nombre (de la A a la Z)
exports.indexByHospital = async function (hospitalId) {
    // Rellene aqui ...
    const pacientes = await models.Patient.findAll({
        where: {
            hospitalId: hospitalId
        },
        order: [
            ['name', 'ASC'] // Orden ascendente de la A a la Z
        ]
    });
    return pacientes;
}
