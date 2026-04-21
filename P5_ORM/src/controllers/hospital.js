const {models} = require('../models');

// Crear un  hospital
exports.create = async function (name, city) {
    // Rellene aqui ...
    const nuevoHospital = await models.Hospital.create({
        name: name,
        city: city
    });
    return nuevoHospital;
};

// Devuelve todos los hospitales
exports.index = async function () {
    // Rellene aqui ...
    const hospitales = await models.Hospital.findAll();
    return hospitales;
}

// Filtra los hospitales por ciudad
exports.indexByCity = async function (city) {
    // Rellene aqui ...
    const hospitales = await models.Hospital.findAll({
        where: {
            city: city
        }
    });
    return hospitales;
}

