'use strict';

const {Model, DataTypes} = require('sequelize');

// Definition of the Quiz model:
module.exports = sequelize => {

	class Hospital extends Model {}

	// Inicialize el modelo Hospital aqui
	Hospital.init(

		// Rellene aqui ...
		{
			name: {
				type: DataTypes.STRING,
				allowNull: false
			},
			city: {
				type: DataTypes.STRING,
				allowNull: false
			},
		},
		
		{
			sequelize,
			modelName: 'Hospital'
		}

	);

	return Hospital;
};