'use strict';

const {Model, DataTypes} = require('sequelize');

// Definition of the Quiz model:
module.exports = sequelize => {

    class Patient extends Model {
    }

    // Inicialize el modelo Patient aqui
    Patient.init(

        // Rellene aqui ...
        {
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            surname: {
                type: DataTypes.STRING,
                allowNull: false
            },
            dni: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            }
        },
        
        {
            sequelize,
            modelName: 'Patient'
        }

    )

    return Patient;
};