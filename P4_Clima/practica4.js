const fs = require('fs/promises');

exports.load = async (citiesFilename) => {
        // Leemos el fichero de forma asincrona
        const data = await fs.readFile(citiesFilename, 'utf8');
        
        // Transformamos texto json a un array de objetos js
        const citiesArray = JSON.parse(data);
        
        return citiesArray;
};

exports.max_temp = (cities) => {
    // map extrae solo las temperaturas, y Math.max saca el valor más alto
    // El operador spread (...) expande el array para pasarlo como argumentos
    return Math.max(...cities.map(city => city.main.temp));
};

exports.min_temp = (cities) => {
    return Math.min(...cities.map(city => city.main.temp));
};

exports.max_temp_min = (cities) => {
    return Math.max(...cities.map(city => city.main.temp_min));
};

exports.min_temp_max = (cities) => {
    return Math.min(...cities.map(city => city.main.temp_max));
};

exports.average_temp = (cities) => {
    // reduce acumula la suma de todas las temperaturas
    const sum = cities.reduce((acumulador, city) => acumulador + city.main.temp, 0);
    return sum / cities.length;
};

exports.warmer_average_temp = (cities) => {
    // Reutilizamos la funcion creada
    const avg = exports.average_temp(cities); 
    
    return cities
        .filter(city => city.main.temp > avg) // Nos quedamos solo con las que superan la media
        .map(city => city.name); // Extraemos el nombre de las ciudades
};

exports.max_north = (cities) => {
    // Usamos reduce para quedarnos con el objeto de la ciudad entera que tenga mayor latitud
    const cityNorth = cities.reduce((max, city) => {
        return (city.coord.lat > max.coord.lat) ? city : max;
    });
    return cityNorth.name;
};

exports.max_south = (cities) => {
    const citySouth = cities.reduce((min, city) => {
        return (city.coord.lat < min.coord.lat) ? city : min;
    });
    return citySouth.name;
};

exports.gravity_center = (cities) => {
    // Calculamos la suma total de latitudes y longitudes
    const sumLat = cities.reduce((acc, city) => acc + city.coord.lat, 0);
    const sumLon = cities.reduce((acc, city) => acc + city.coord.lon, 0);
    
    // Devolvemos el objeto con las medias
    return {
        lat: sumLat / cities.length,
        lon: sumLon / cities.length
    };
};

exports.closest_GC = (cities) => {
    // 1. Obtenemos las coordenadas del centro de gravedad
    const gc = exports.gravity_center(cities);
    
    // 2. Buscamos la ciudad con la menor distancia a ese centro
    const closestCity = cities.reduce((closest, city) => {
        // Distancia euclídea de la ciudad actual iterada
        const distCity = Math.sqrt(Math.pow(city.coord.lat - gc.lat, 2) + Math.pow(city.coord.lon - gc.lon, 2));
        
        // Distancia euclídea de la ciudad más cercana guardada hasta el momento
        const distClosest = Math.sqrt(Math.pow(closest.coord.lat - gc.lat, 2) + Math.pow(closest.coord.lon - gc.lon, 2));
        
        return (distCity < distClosest) ? city : closest;
    });
    
    return closestCity.name;
};