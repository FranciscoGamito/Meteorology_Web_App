//Puts the options in a myDataLIst => puts the countries options in the datalist for counties
export async function loadCountries(APIKey, myDataList) {
    console.log("The function (loadLocations) was iniciated");
    //The header is my permision to acess to the API Data
    const headers = {"X-CSCAPI-KEY" : APIKey};

    //Gets a list with all counties and transforms it to a .json File.
     const rawCountry = await fetch(`https://api.countrystatecity.in/v1/countries`, {headers});
     const countries = await rawCountry.json();
    // The data is like this {name: "Portugal", iso2: "PT"}
    //Runs for each country
    countries.forEach(async (country) => {
        //creates an option and sets its value to the country name
        const option = document.createElement("option");
        option.value = `${country.name}`
        //Then appends the option to the datalist
        myDataList.appendChild(option);
    })
    return countries //So i can get the ISO Value
}

//Puts the options in a myDataList of the selectedCountISO
export async function loadCities(APIKey, myDataList, selectedCountISO) {
    console.log(`The function (loadCities) was inicieated with selectedCountISO = ${selectedCountISO}`)
    //The header is my permision to acess to the API Data
    const headers = {"X-CSCAPI-KEY" : APIKey};

    myDataList.innerHTML = "" //Makes sure that myDataList is empty

    //Gets a list with all the cities of a country
    const rawCities = await fetch(`https://api.countrystatecity.in/v1/countries/${selectedCountISO}/cities`, {headers});
    const cities = await rawCities.json();
    //Runs for each city
    cities.forEach(async (city) => { //Creates and appends the options
        const option = document.createElement("option");
        option.value = `${city.name}`;
        myDataList.appendChild(option);
    })
    return cities
}

//This function shall recieve the country ISO and the city name and return the geoinfo's about the city
export async function cityMeteo(selectedCountISO, selectedCity, Table) {
    console.log(`The function (cityMeteo) was inicieted with selectedCountISO = ${selectedCountISO} and selectedCity = ${selectedCity}`);
    //Its the dinamic url for the api Open-Meteo-geocoding | THE encodeURIComponent is used to garantee that the name of the city is good to write in an url
    const rawCityInfoGeo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(selectedCity)}&countryCode=${selectedCountISO}&count=10&language=pt`);
    const cityInfoGeo = await rawCityInfoGeo.json();
    //For some reason the data is inside an array with one, [0] indexes
    console.log(cityInfoGeo);

    console.log(cityInfoGeo.results);
    console.log(cityInfoGeo.results[0]);
    console.log(cityInfoGeo.results[0].latitude);
    console.log(cityInfoGeo.results[0].longitude);
    console.log(cityInfoGeo.results[0].timezone);
    //To store diferent informations
    const latitude = cityInfoGeo.results[0].latitude;
    const longitude = cityInfoGeo.results[0].longitude;
    const timezone = cityInfoGeo.results[0].timezone;
    console.log(`latitude=${latitude}, longitude=${longitude}, timezone=${timezone}`);

    const rawWeatherData = await fetch( //Dinamic url to get the meteorological Data
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&timezone=${timezone}`
    )
    const weatherData = await rawWeatherData.json();
    console.log(weatherData) //This is the waetherData of the city
    return weatherData
}

export function weatherCodeInfo(code) { //Transforms the weather code to words | This information is in the API oficial documentation
    //To be sure that code is a Number
    code = Number(code)

    const weatherMap = {
        0:  { text: "Limpo", icon: "wi wi-day-sunny" },
        1:  { text: "Principalmente limpo", icon: "wi wi-day-sunny" },
        2:  { text: "Parcialmente nublado", icon: "wi wi-cloudy" },
        3:  { text: "Nublado", icon: "wi wi-cloudy" },
        45: { text: "Nevoeiro", icon: "wi wi-cloudy" },
        48: { text: "Nevoeiro com geada", icon: "wi wi-cloudy" },
        51: { text: "Chuvisco fraco", icon: "wi wi-rain" },
        53: { text: "Chuvisco moderado", icon: "wi wi-rain" },
        55: { text: "Chuvisco intenso", icon: "wi wi-rain" },
        56: { text: "Chuvisco gelado fraco", icon: "wi wi-rain" },
        57: { text: "Chuvisco gelado intenso", icon: "wi wi-rain" },
        61: { text: "Chuva fraca", icon: "wi wi-rain" },
        63: { text: "Chuva moderada", icon: "wi wi-rain" },
        65: { text: "Chuva forte", icon: "wi wi-rain" },
        66: { text: "Chuva gelada fraca", icon: "wi wi-rain" },
        67: { text: "Chuva gelada forte", icon: "wi wi-rain" },
        71: { text: "Neve fraca", icon: "wi wi-rain" },
        73: { text: "Neve moderada", icon: "wi wi-rain" },
        75: { text: "Neve forte", icon: "wi wi-rain" },
        77: { text: "Grãos de neve", icon: "wi wi-rain" },
        80: { text: "Aguaceiros fracos", icon: "wi wi-rain" },
        81: { text: "Aguaceiros moderados", icon: "wi wi-rain" },
        82: { text: "Aguaceiros fortes", icon: "wi wi-rain" },
        85: { text: "Aguaceiros de neve fracos", icon: "wi wi-rain" },
        86: { text: "Aguaceiros de neve fortes", icon: "wi wi-rain" },
        95: { text: "Trovoada", icon: "wi wi-thunderstorm" },
        96: { text: "Trovoada com granizo fraco", icon: "wi wi-thunderstorm" },
        99: { text: "Trovoada com granizo forte", icon: "wi wi-thunderstorm" }
    };

    return weatherMap[code] || { text: "Desconhecido", icon: "unknown" };
}