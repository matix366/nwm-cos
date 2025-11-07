const input = document.querySelector('input');
const button = document.querySelector('button');
const errorMsg = document.querySelector('p.error_msg');
const cityName = document.querySelector('h2.city_name');
const weatherImg = document.querySelector('img.weather_img');
const temp = document.querySelector('p.temp');
const weatherDesc = document.querySelector('p.weather_description');
const feelsLike = document.querySelector('span.feels_like');
const preesure = document.querySelector('span.pressure');
const humidity = document.querySelector('span.humidity');
const windSpeed = document.querySelector('span.wind_speed');
const visibility = document.querySelector('span.visibility');
const clouds = document.querySelector('span.clouds');
const pollutionImg = document.querySelector('img.img_pollution');
const pollutionValue = document.querySelector('p.value');

const APIinfo = {
    link: 'https://api.openweathermap.org/data/2.5/weather?q=',
    key: '&appid=94cb11adeebd5a5f6d0519c4ba740314',
    units: '&units=metric',
    lang: '&lang=pl'
};


function getWeather() {
    APIcity = input.value || 'Tokyo';
    apiURL = `${APIinfo.link}${APIcity}${APIinfo.key}${APIinfo.units}${APIinfo.lang}`;

    axios.get(apiURL).then((response) => {
        // console.log(response.data);

        cityName.textContent = `${response.data.name}, ${response.data.sys.country}`;
        weatherImg.src = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`;
        temp.textContent = `${Math.round(response.data.main.temp)}°C`;
        weatherDesc.textContent = `${response.data.weather[0].description}`;
        weatherDesc.classList.add('description-red');
        feelsLike.textContent = `${Math.round(response.data.main.feels_like)}°C`;
        preesure.textContent = `${response.data.main.pressure}hPa`;
        humidity.textContent = `${response.data.main.humidity}%`;
        windSpeed.textContent = `${Math.round((response.data.wind.speed) * 3.6)}km/h`;
        visibility.textContent = `${response.data.visibility / 1000}km`;
        clouds.textContent = `${response.data.clouds.all}%`;
        errorMsg.textContent = '';
        apiURLpollution = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${response.data.coord.lat}&lon=${response.data.coord.lon}${APIinfo.key}`;

        axios.get(apiURLpollution).then((res) => {
            console.log(res);
            pollutionValue.textContent = `${res.data.list[0].components.pm2_5}`;
            const pollutionValueNumber = res.data.list[0].components.pm2_5
            if (pollutionValueNumber < 10) {
                pollutionImg.style.backgroundColor = '#51b728ff';
            }
            else if (pollutionValueNumber >= 10 && pollutionValueNumber < 25) {
                pollutionImg.style.backgroundColor = '#7aae25ff';
            }
            else if (pollutionValueNumber >= 25 && pollutionValueNumber < 50) {
                pollutionImg.style.backgroundColor = '#c3da17ff';
            }
            else if (pollutionValueNumber >= 50 && pollutionValueNumber < 75) {
                pollutionImg.style.backgroundColor = '#d89b17ff';
            }
            else {
                pollutionImg.style.backgroundColor = '#d84117ff';
            }
        })
    }).catch((error) => {
        //console.log(error.response.data);
        errorMsg.textContent = `${error.response.data.message}`;
        [cityName, temp, weatherDesc, feelsLike, humidity, pressure, visibility, clouds, windSpeed].forEach((el) => {
            el.textContent = '';
        }

        )
        weatherImg.src = '';

    }).finally(() => {
        input.value = '';
    })

}

function getWeatherByEnter(e) {
    if (e.key === 'Enter')
        getWeather();
}

button.addEventListener('click', getWeather);
input.addEventListener('keypress', getWeatherByEnter)