'use strict';

const {Model, DataTypes} = require('sequelize');

// Definition of the Quiz model:
module.exports = sequelize => {

    class Doctor extends Model {
    }

    // Inicialize el modelo Doctor aqui
    Doctor.init(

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
            speciality: {
                type: DataTypes.STRING,
                allowNull: false
            },
        },
        {
            sequelize,
            modelName: 'Doctor' 
        }
        
        



    )

    return Doctor;
};