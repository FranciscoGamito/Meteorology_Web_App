import * as utils from "./utils.js"
import * as Config from "./constants.js"

//It is the id for the datalist selection box "locations-list"
const count_W_DL = document.getElementById(`${Config.count_W_DL_Id}`);

//Variable to store the countries information
let CountriesData = []

//To store the information about the selected place so that it can be used in the button
const currentSelection = {
    isoCode: null, //Store the isoCode of the country
    countryName: null, //Stores the country name
    cityName: null, //Store the city name
    cityWeather: null //Store the city weather
}

//Runs when the document is loaded
document.addEventListener('DOMContentLoaded', async() => { //EventListener ----------------------
    console.log("The page loaded! ;)");
    //Loads the countries
    CountriesData = await utils.loadCountries(Config.locationsListAPIKEY, count_W_DL); //The wait is necessary to not cause bugs with empty arrays
});//EventListener ----------------------


//Its the input countries-write
const count_W_In = document.getElementById(Config.count_W_In_Id);
//Its the datalist cities_list
const cit_W_DL = document.getElementById(Config.cit_W_DL_Id);
//Variable to store the cities of selected country
let CitiesData = []

//Runs when something in the input "countries-write" changes
count_W_In.addEventListener("input", async (e) => { //Event Listener ---------------------------------------
    //Store what is wirtten in the input box
    const selectedCountryName = e.target.value;

    const selectedCountry = CountriesData.find( // selectedCountry is equal to the country name if the input is a country name
        country => country.name === selectedCountryName
    ) 

    if (selectedCountry) {
        currentSelection.isoCode = selectedCountry.iso2; //isoCode stores the iso2 of said country
        currentSelection.countryName = selectedCountry.name; //Stores the country name
        currentSelection.cityName = "" //If one changes the country it garrantees that the city is empty
        cit_W_In.value = "" //Samething as above
        console.log(`selected Country Iso: ${currentSelection.isoCode}`);   
        CitiesData = await utils.loadCities(Config.locationsListAPIKEY, cit_W_DL, currentSelection.isoCode); //Loads the cities | The wait is necessary to not cause bugs with empty arrays
    }

})//Event Listener ------------------------------------- end

//Is the cities input box
const cit_W_In = document.getElementById(Config.cit_W_In_Id)

//Runs when the input in the city textbox changes
cit_W_In.addEventListener("input", (e) => { //Event Listener --------------------------------------------------
    const selectedCityName = e.target.value; //Store what is written in the input box

    const selectedCity = CitiesData.find( //selectedCity stores all the information about the selected city
        city => city.name === selectedCityName  //selectedCity only stores the information of "city" if "city.name" is equal to waht is written in the input
    )
    if (selectedCity) {
        console.log(selectedCity);//Prints {name="Beja", id="80183"}
        currentSelection.cityName = selectedCity.name //Stores the city name | This way we can use it outside this eventListener
    }
}) //Event Listener ------------------------------------------------------------------ end

//Where it's created all const of the weather table -----------------------------------------------
//Table with the waether information
const weather_Tbl = document.getElementById(Config.weather_Tbl_Id);
//Table city info 
const weather_Tbl_City= document.getElementById(Config.weather_Tbl_City_Id);
//Table country info 
const weather_Tbl_Country = document.getElementById(Config.weather_Tbl_Country_Id);
//Table latitude info 
const weather_Tbl_Latitude = document.getElementById(Config.weather_Tbl_Latitude_Id);
//Table longitude 
const weather_Tbl_Longitude = document.getElementById(Config.weather_Tbl_Longitude_Id);
//Table day_time
const weather_Tbl_Day_Time = document.getElementById(Config.weather_Tbl_Day_Time_Id);
//Table timezone 
const weather_Tbl_Timezone = document.getElementById(Config.weather_Tbl_Timezone_Id);
//Table temperature 
const weather_Tbl_Temperature = document.getElementById(Config.weather_Tbl_Temperature_Id);
//Table humidity 
const weather_Tbl_Humidity = document.getElementById(Config.weather_Tbl_Humidity_Id);
//Table apparent temperature 
const weather_Tbl_Apparent_Temperature = document.getElementById(Config.weather_Tbl_Apparent_Temperature_Id);
//Table precipitation 
const weather_Tbl_Precipitation = document.getElementById(Config.weather_Tbl_Precipitation_Id);
//Table cloud 
const weather_Tbl_Cloudiness = document.getElementById(Config.weather_Tbl_Cloudiness_Id);
//Table wind speed 
const weather_Tbl_Wind_Spd = document.getElementById(Config.weather_Tbl_Wind_Spd_Id);
//Table wind direction 
const weather_Tbl_Wind_Dir = document.getElementById(Config.weather_Tbl_Wind_Dir_Id);
//weather code 
const weather_Tbl_Code = document.getElementById(Config.weather_Tbl_Code_Id);
//This is the code icon
const weather_Tbl_Code_Icon = document.getElementById(Config.weather_Tbl_Code_Icon_Id);
//This is the code text
const weather_Tbl_Code_Text = document.getElementById(Config.weather_Tbl_Code_Text_Id);

//Is the button to selection
const select_But = document.getElementById(Config.select_But_Id)
console.log("Aqui")
select_But.addEventListener("click", async () => { //Event Listener -----------------------------
    console.log("selectedCountISO =", currentSelection.isoCode);
    console.log("selectedCity =", currentSelection.cityName);

    if (!currentSelection.isoCode || !currentSelection.cityName) { //If there isn't a proper country and city selected, it doens't work
        console.log("Select a country and a city.");
        return;
    }

    currentSelection.cityWeather = await utils.cityMeteo( //Retuns the weather info of said city
        currentSelection.isoCode
        ,currentSelection.cityName,
        weather_Tbl)
    console.log(`currentSelection.cityWeather = `, currentSelection.cityWeather);
    console.log(`current section: `, currentSelection.cityWeather.current);

    //Stores a text and an icon information
    console.log(`currentSelection.cityWeather.current.weather_code: `, currentSelection.cityWeather.current.weather_code)
    const weather_code_Info = utils.weatherCodeInfo(currentSelection.cityWeather.current.weather_code)
    console.log(`weather_code_Info: `,weather_Tbl_Code_Icon )

    //This is just so i can get a better representation in the Day_Time line
    const Day = currentSelection.cityWeather.current.time.slice(0, 9); 
    const Time = currentSelection.cityWeather.current.time.slice(-5);

    //This lines gives the necessary information to the table
    weather_Tbl_City.textContent = currentSelection.cityName;
    weather_Tbl_Country.textContent = currentSelection.countryName;
    weather_Tbl_Latitude.textContent = currentSelection.cityWeather.latitude;
    weather_Tbl_Longitude.textContent = currentSelection.cityWeather.longitude;
    weather_Tbl_Day_Time.textContent = `${Day} / ${Time}`; //This is the said better representation
    weather_Tbl_Timezone.textContent = currentSelection.cityWeather.timezone_abbreviation;
    weather_Tbl_Temperature.textContent = `${currentSelection.cityWeather.current.temperature_2m} ºC`;
    weather_Tbl_Humidity.textContent = `${currentSelection.cityWeather.current.relative_humidity_2m} %`;
    weather_Tbl_Apparent_Temperature.textContent = `${currentSelection.cityWeather.current.apparent_temperature} ºC`;
    weather_Tbl_Precipitation.textContent = `${currentSelection.cityWeather.current.precipitation} mm`;
    weather_Tbl_Cloudiness.textContent = `${currentSelection.cityWeather.current.cloud_cover} %`;
    weather_Tbl_Wind_Spd.textContent = `${currentSelection.cityWeather.current.wind_speed_10m} Km/h`;
    weather_Tbl_Wind_Dir.textContent = `${currentSelection.cityWeather.current.wind_direction_10m} º`;
    weather_Tbl_Code_Text.textContent = weather_code_Info.text
    weather_Tbl_Code_Icon.className = weather_code_Info.icon;

    //Showns the table and de another-selection button
    weather_Tbl.style = "display: block"

}) //Event Listener ----------------------------------- end

//This is the button to make another selection | The button only appears when the Table appears 
const another_selection_Button = document.getElementById(Config.another_Selection_Button_Id)

another_selection_Button.addEventListener("click", () => { //Event Listener ---------------------------------------------------
    console.log("Button clicked")
    weather_Tbl.style = "display: none" //This hides the table and the button
    count_W_In.value = "" //Puts the inputs empty
    cit_W_In.value = ""

    currentSelection.isoCode = null //This puts the currentSelection as null
    currentSelection.countryName = null
    currentSelection.cityName = null
    currentSelection.cityWeather = null
}) //Event Listener ------------------------------------------------------------------ end

//This are the buttons to changes the page
const page1_to_page2 = document.getElementById(Config.page1_to_page2_Id)
const page2_to_page1 = document.getElementById(Config.page2_to_page1_Id)
//This are the pages
const page1 = document.getElementById(Config.page1_Id)
const page2 = document.getElementById(Config.page2_Id)

//Code to chages the pages
page1_to_page2.addEventListener("click", () => { //Hides the page1 and shows the page2
    page1.style = "display: none"
    page2.style = "display: block"
})
page2_to_page1.addEventListener("click", () => { //Hides the page2 and shows the page1
    page2.style = "display: none"
    page1.style = "display: block"
})