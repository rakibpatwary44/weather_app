const inpurBox = document.getElementById('input-box')
const button = document.getElementById('serchBtn')
const weatherImg = document.getElementById('weather-img')
const temperatuer = document.getElementById('temp')
const descripton = document.getElementById('descrt')
const huminty = document.getElementById('huminty')
const wind = document.getElementById('wind-speed')
const loction_not_found = document.querySelector('.loction-not-found')
const weather_body = document.getElementById('weather_body')


async function cheekWeather(city) {
    const api_key = "cba9ff48d5821adb2fbd4da12c16d4d9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

    const weather_data = await fetch(`${url}`)
        .then(res => res.json())


    if (weather_data.cod === '404') {
        loction_not_found.style.display = "flex";
        weather_body.style.display = "none";

        console.log("crror")
        return;
    }
    loction_not_found.style.display = "none";

    weather_body.style.display = "flex";


    temperatuer.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C `

    descripton.innerHTML = `${weather_data.weather[0]
        .description}`

    huminty.innerHTML = `${weather_data.main.humidity}%`
    wind.innerHTML = `${weather_data.wind.speed}km/h`
    console.log(weather_data)


    switch (weather_data.weather[0].main) {
        case 'Clouds':
            weatherImg.src = " /weather app/assets/cloud.png"
            break;
        case 'Clear':
            weatherImg.src = " /weather app/assets/clear.png"
            break;
        case 'Rain':
            weatherImg.src = " /weather app/assets/rain.png"
            break;
        case 'Mist':
            weatherImg.src = " /weather app/assets/mist.png"
            break;
        case 'Snow':
            weatherImg.src = " /weather app/assets/snow.png"
            break;
    }
}

button.addEventListener('click', () => {
    cheekWeather(inpurBox.value)
})