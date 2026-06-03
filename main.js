const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&";
/*
  ### Replace API_KEY with your own please!!!! ###
*/

const $ = document.querySelectorAll;
// const selectOne = document.querySelector;
const API_KEY = "a776e6f06f3c3f19ee430770528125aa";

let cities = [];

const onCityClick = (event) => {
    event.target.style.display = "none";

    cities = cities.filter(
        (city) => city.includes(`id=${event.target.id}`) === false
    );

    localStorage.setItem("cities", JSON.stringify(cities));
};

const registerCityListeners = () => {
    document
        .querySelectorAll(".city")
        .forEach((node) => node.addEventListener("click", onCityClick));
};

const cityTemplate = (data) => {
    const cityName = data.name;
    const temperature = data.main.temp;
    const feelsLike = data.weather[0].main;
    const icon = `http://openweathermap.org/img/wn/10d@2x.png`;

    return `<div class="city" id="${cityName}">
          <img class="weather-icon" src="${icon}" />
          <strong>${temperature}°C in ${cityName}</strong>
          <strong>Skies are: ${feelsLike}</strong>
          </div>`;
};

const saveCityAndDisplayWeather = (data) => {
    const city = cityTemplate(data);

    cities.push(city);
    localStorage.setItem("cities", JSON.stringify(cities));
    document.querySelector("#city-list").innerHTML = cities.join("");
    registerCityListeners();
};

const onLocationSuccess = (position) => {
    const latitude = position.coords.latitude;
    const {longitude} = position.coords;

    const request = `${API_URL}appid=${API_KEY}&lat=${latitude}&lon=${longitude}`;

    fetch(request)
        .then((res) => res.json())
        .then(saveCityAndDisplayWeather);
};

const hideErrorMessages = () => {
    document.querySelector(".search-error-message").style.display = "none";
    document.querySelector(".location-error-message").style.display = "none";
};

const handleLocationClick = () => {
    hideErrorMessages();
    navigator.geolocation.getCurrentPosition(onLocationSuccess, () => {
        document.querySelector(".location-error-message").style.display = "block";
    });
};

const handleSearchClick = () => {
    const city = document.querySelector("#city").value;
    hideErrorMessages();

    if (city.length > 0) {
        const request = `${API_URL}appid=${API_KEY}&q=${city}`;

        fetch(request)
            .then((res) => res.json())
            .then(saveCityAndDisplayWeather)
            .catch((error) => {
                document.querySelector(".search-error-message").style.display = "block";
            });
    }
};


const initPage = () => {
    document
        .querySelector("#btn-location")
        .addEventListener("click", handleLocationClick);

    document
        .querySelector("#btn-search")
        .addEventListener("click", handleSearchClick);

    const savedCities = JSON.parse(localStorage.getItem("cities"));

    if (savedCities) {
        cities = savedCities;

        document.querySelector("#city-list").innerHTML = cities.join("");
    }
    registerCityListeners();
};

window.addEventListener("load", initPage);
