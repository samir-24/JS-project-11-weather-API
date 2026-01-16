const API_KEY = "c942490ffc002ebc88f36bb95874ac92";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const btn = document.getElementById("btn");

const cityEl = document.getElementById("city");
const dateEl = document.getElementById("date");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const iconEl = document.getElementById("icon");

function getTodayDate() {
    return new Date().toDateString();
}

async function getWeather(city) {
    try {
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        console.log(data); // for debugging

        if (response.status === 401) {
            alert("API Key Invalid or Not Activated Yet");
            return;
        }

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        cityEl.innerText = data.name;
        dateEl.innerText = getTodayDate();
        tempEl.innerText = Math.round(data.main.temp) + "°C";
        conditionEl.innerText = data.weather[0].main;
        iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    } catch (error) {
        alert("Network error");
    }
}

btn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

cityInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") btn.click();
});
